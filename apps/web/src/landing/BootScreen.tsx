import { boot, pathChoice } from "@wirelight/content/intro";
import type { Path } from "@wirelight/rooms";
import { useEffect, useRef, useState } from "react";
import { useDialogFocus } from "../play/focus";
import { reducedMotion } from "../progress/motion";
import { useProgress } from "../progress/progress";

// The opening (0114, 0130): the robot switching back on. A dark screen, a few system lines one after
// another, then the briefing: who you are, what the palace is, what you're here to do, and how much you
// already know about networks. Choosing an answer goes in. Any key or click during the system lines
// jumps to the briefing; the briefing waits for the player. Shown on a first visit (Skip intro starts at
// the briefing). No 3D: the room loads behind it.

const FIRST_MS = 500;
const STEP_MS = 650;
const HOLD_MS = 700;
/** The briefing's buttons ignore presses for this long after it appears. */
const ARM_MS = 400;

function Briefing({ onDone }: { onDone: () => void }) {
  const path = useProgress((s) => s.path);
  const choosePath = useProgress((s) => s.choosePath);
  const ref = useRef<HTMLElement>(null);
  useDialogFocus(ref, { trap: true });
  // The key or click that jumped here (a Space's keyup, a click's release) must not also answer.
  const [shownAt] = useState(() => performance.now());
  const settled = () => performance.now() - shownAt > ARM_MS;
  return (
    <section ref={ref} className="briefing" aria-labelledby="briefing-title">
      <h1 id="briefing-title" className="boot-title">
        {boot.briefing.title}
      </h1>
      {boot.briefing.lines.map((line) => (
        <p key={line} className="briefing-line">
          {line}
        </p>
      ))}
      {path ? (
        <div className="panel-actions">
          <button type="button" className="briefing-start" data-autofocus="" onClick={() => settled() && onDone()}>
            {pathChoice.start}
          </button>
        </div>
      ) : (
        <>
          <p className="briefing-ask" id="briefing-ask">
            {pathChoice.ask}
          </p>
          <div className="path-options">
            {pathChoice.options.map((o) => (
              <button
                key={o.id}
                type="button"
                data-suggested={o.id === "new" ? "yes" : "no"}
                data-autofocus={o.id === "new" ? "" : undefined}
                onClick={() => {
                  if (!settled()) return;
                  choosePath(o.id as Path);
                  onDone();
                }}
              >
                <strong>{o.title}</strong>
                <span>{o.line}</span>
                {o.id === "new" && <em>{pathChoice.suggested}</em>}
              </button>
            ))}
          </div>
          <p className="panel-note">{pathChoice.note}</p>
        </>
      )}
    </section>
  );
}

export function BootScreen({ onDone, briefingOnly = false }: { onDone: () => void; briefingOnly?: boolean }) {
  const [shown, setShown] = useState(briefingOnly || reducedMotion() ? boot.lines.length : 0);
  const [briefing, setBriefing] = useState(briefingOnly);

  useEffect(() => {
    if (briefing) return;
    const done = shown >= boot.lines.length;
    const timer = setTimeout(
      done ? () => setBriefing(true) : () => setShown((n) => n + 1),
      done ? HOLD_MS : shown === 0 ? FIRST_MS : STEP_MS,
    );
    return () => clearTimeout(timer);
  }, [shown, briefing]);

  // During the system lines, any key or click jumps to the briefing (it never skips the briefing itself).
  useEffect(() => {
    if (briefing) return;
    const jump = () => {
      setShown(boot.lines.length);
      setBriefing(true);
    };
    window.addEventListener("keydown", jump);
    window.addEventListener("pointerdown", jump);
    return () => {
      window.removeEventListener("keydown", jump);
      window.removeEventListener("pointerdown", jump);
    };
  }, [briefing]);

  return (
    <div className="boot" data-stage={briefing ? "briefing" : "lines"}>
      <div className="boot-lines" role="status" aria-live="polite" aria-label={boot.title}>
        <p className="boot-title">{boot.title}</p>
        {boot.lines.slice(0, shown).map((line) => (
          <p key={line.label} className="boot-line">
            <span className="boot-label">{line.label}</span>
            <span className="boot-dots" />
            <span className={`boot-state ${line.tone}`}>{line.state}</span>
          </p>
        ))}
      </div>
      {briefing ? <Briefing onDone={onDone} /> : <p className="boot-skip">{boot.skip}</p>}
    </div>
  );
}
