"use client";

import { useRef, useState, type PointerEvent } from "react";
import styles from "./PageEditor.module.css";

const sections = [
  { name: "Cover", title: "A weekend in Norway", detail: "FIELD GUIDE   /   04" },
  { name: "Newsletter", title: "Get the Sunday letter", detail: "A new trip in your inbox each week." },
  { name: "Weather", title: "14°   Partly cloudy", detail: "Bergen · Sunset at 21:42" },
  { name: "Trail guide", title: "The lakeside trail", detail: "6.2 km   ·   2 hours   ·   Easy" },
];
const original = sections.map((_, i) => i);
type Drag = { id: number; start: number; step: number; offset: number };

function move(ids: number[], from: number, to: number) {
  const next = [...ids];
  next.splice(to, 0, ...next.splice(from, 1));
  return next;
}

export default function PageEditor() {
  const [history, setHistory] = useState([original]);
  const [drag, setDrag] = useState<Drag | null>(null);
  const [message, setMessage] = useState("");
  const undo = useRef<HTMLButtonElement>(null);
  const ids = history[history.length - 1];
  const from = drag ? ids.indexOf(drag.id) : -1;
  const to = drag ? from + Math.round(drag.offset / drag.step) : -1;
  const preview = drag ? move(ids, from, to) : ids;

  function edit(next: number[], announcement: string) {
    setHistory([...history.slice(-30), next]);
    setMessage(announcement);
  }

  function reorder(start: number, end: number) {
    if (start === end || end < 0 || end >= ids.length) return;
    edit(move(ids, start, end), sections[ids[start]].name + " moved to position " + (end + 1));
  }

  function startDrag(event: PointerEvent<HTMLButtonElement>, id: number) {
    if (!event.isPrimary || event.button !== 0 || ids.length < 2) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    const step = event.currentTarget.closest("li")!.getBoundingClientRect().height;
    setDrag({ id, start: event.clientY, step, offset: 0 });
  }

  return (
    <div className={styles.editor} role="group" aria-label="Customize a sample website"
      onKeyDown={event => { if (event.key === "Escape") setDrag(null); }}>
      <div className={styles.toolbar}>
        <span>Drag to reorder. Use × to hide.</span>
        <div>
          <button ref={undo} disabled={history.length === 1 || !!drag} onClick={() => {
            setHistory(history.slice(0, -1));
            setMessage("Last change undone");
          }}>↶ Undo</button>
          <button disabled={!!drag || ids.join() === original.join()} onClick={() => edit(original, "Page reset")}>Reset</button>
        </div>
      </div>
      <div className={styles.page}>
        <div className={styles.masthead}><strong>Northbound</strong><span>Travel journal</span></div>
        <ol className={styles.list} style={{ height: "calc(var(--row) * " + Math.max(1, ids.length) + ")" }}>
          {[...ids, ...original.filter(id => !ids.includes(id))].map(id => {
            const { name, title, detail } = sections[id];
            const index = ids.indexOf(id);
            const held = drag?.id === id;
            const position = preview.indexOf(id);
            return (
              <li key={id} inert={index < 0} data-hidden={index < 0} data-held={held}
                style={{ transform: held ? "translateY(calc(" + index * 100 + "% + " + drag.offset + "px))" :
                  "translateY(" + Math.max(0, position) * 100 + "%)" }}>
                <div className={styles.block} data-section={id}>
                  <button className={styles.handle} aria-label={"Drag " + name + " or use up and down arrow keys"}
                    disabled={ids.length < 2}
                    onPointerDown={event => startDrag(event, id)}
                    onPointerMove={event => {
                      if (!held || !event.currentTarget.hasPointerCapture(event.pointerId)) return;
                      const offset = Math.max(-from * drag.step, Math.min((ids.length - 1 - from) * drag.step, event.clientY - drag.start));
                      setDrag({ ...drag, offset });
                    }}
                    onPointerUp={() => { if (held) { setDrag(null); reorder(from, to); } }}
                    onLostPointerCapture={() => setDrag(null)}
                    onKeyDown={event => {
                      if (event.key === "ArrowUp" || event.key === "ArrowDown") {
                        event.preventDefault();
                        reorder(index, index + (event.key === "ArrowUp" ? -1 : 1));
                      }
                    }}>
                    <svg width="16" height="22" viewBox="0 0 16 22" fill="currentColor" aria-hidden="true">
                      {[5,11,17].map(y => <g key={y}><circle cx="5" cy={y} r="1.6"/><circle cx="11" cy={y} r="1.6"/></g>)}
                    </svg>
                  </button>
                  <div className={styles.copy}><strong>{title}</strong><small>{detail}</small></div>
                  <div className={styles.actions}>
                    <button aria-label={"Move " + name + " up"} disabled={!!drag || index <= 0} onClick={() => reorder(index, index - 1)}>↑</button>
                    <button aria-label={"Move " + name + " down"} disabled={!!drag || index === ids.length - 1} onClick={() => reorder(index, index + 1)}>↓</button>
                    <button aria-label={"Hide " + name} disabled={!!drag} onClick={() => {
                      edit(ids.filter(item => item !== id), name + " hidden");
                      requestAnimationFrame(() => undo.current?.focus({ preventScroll: true }));
                    }}>×</button>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
        {!ids.length && <div className={styles.empty}>All sections hidden. Reset to bring them back.</div>}
      </div>
      <span className="sr-only" role="status">{message}</span>
    </div>
  );
}
