import { useEffect, useRef } from 'react';
import { EditorView, basicSetup } from 'codemirror';
import { python } from '@codemirror/lang-python';
import { EditorState, StateEffect, StateField, type Extension } from '@codemirror/state';
import { Decoration, type DecorationSet, keymap } from '@codemirror/view';
import { indentWithTab } from '@codemirror/commands';
import { HighlightStyle, syntaxHighlighting } from '@codemirror/language';
import { tags } from '@lezer/highlight';

// Uses the same tok-* classes as static code blocks, so colors follow light/dark mode.
const highlight = HighlightStyle.define([
  { tag: [tags.keyword, tags.controlKeyword, tags.definitionKeyword, tags.moduleKeyword, tags.operatorKeyword, tags.bool, tags.null, tags.self], class: 'tok-kw' },
  { tag: [tags.string, tags.special(tags.string)], class: 'tok-str' },
  { tag: tags.number, class: 'tok-num' },
  { tag: tags.comment, class: 'tok-com' },
  { tag: [tags.function(tags.definition(tags.variableName)), tags.definition(tags.className)], class: 'tok-def' },
  { tag: tags.standard(tags.variableName), class: 'tok-bi' },
]);

const setMarks = StateEffect.define<{ trace: number | null; error: number | null }>();
const marks = StateField.define<DecorationSet>({
  create: () => Decoration.none,
  update(deco, tr) {
    deco = deco.map(tr.changes);
    for (const e of tr.effects) {
      if (!e.is(setMarks)) continue;
      const ranges = [];
      const doc = tr.state.doc;
      const { trace, error } = e.value;
      if (error && error >= 1 && error <= doc.lines) ranges.push(Decoration.line({ class: 'cm-errorLine' }).range(doc.line(error).from));
      if (trace && trace >= 1 && trace <= doc.lines && trace !== error) ranges.push(Decoration.line({ class: 'cm-traceLine' }).range(doc.line(trace).from));
      ranges.sort((a, b) => a.from - b.from);
      deco = Decoration.set(ranges);
    }
    return deco;
  },
  provide: (f) => EditorView.decorations.from(f),
});

const theme = EditorView.theme({
  '&': { backgroundColor: 'transparent' },
  '.cm-gutters': { backgroundColor: 'transparent', borderRight: '1px solid rgba(148,163,184,0.3)' },
  '.cm-content': { fontFamily: 'var(--font-mono)' },
  '.cm-scroller': { fontFamily: 'var(--font-mono)', lineHeight: '1.6' },
});

export function Editor({ value, onChange, traceLine, errorLine, readOnly = false, label, onRun }: {
  value: string;
  onChange: (v: string) => void;
  traceLine?: number | null;
  errorLine?: number | null;
  readOnly?: boolean;
  label: string;
  onRun?: () => void;
}) {
  const host = useRef<HTMLDivElement>(null);
  const view = useRef<EditorView | null>(null);
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;
  const onRunRef = useRef(onRun);
  onRunRef.current = onRun;

  useEffect(() => {
    const exts: Extension[] = [
      basicSetup,
      python(),
      syntaxHighlighting(highlight),
      marks,
      theme,
      keymap.of([{ key: 'Mod-Enter', run: () => (onRunRef.current?.(), true) }, indentWithTab]),
      EditorView.updateListener.of((u) => {
        if (u.docChanged) onChangeRef.current(u.state.doc.toString());
      }),
      EditorView.contentAttributes.of({ 'aria-label': label, dir: 'ltr' }),
      EditorState.readOnly.of(readOnly),
    ];
    view.current = new EditorView({ state: EditorState.create({ doc: value, extensions: exts }), parent: host.current! });
    return () => view.current?.destroy();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // external value changes (load example / reset)
  useEffect(() => {
    const v = view.current;
    if (v && v.state.doc.toString() !== value) v.dispatch({ changes: { from: 0, to: v.state.doc.length, insert: value } });
  }, [value]);

  useEffect(() => {
    const v = view.current;
    if (!v) return;
    v.dispatch({ effects: setMarks.of({ trace: traceLine ?? null, error: errorLine ?? null }) });
    if (traceLine && traceLine <= v.state.doc.lines) {
      const pos = v.state.doc.line(traceLine).from;
      v.dispatch({ effects: EditorView.scrollIntoView(pos, { y: 'nearest' }) });
    }
  }, [traceLine, errorLine, value]);

  return <div ref={host} dir="ltr" className="h-full min-h-[240px] overflow-auto" />;
}
