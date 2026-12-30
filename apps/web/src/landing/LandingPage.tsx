import { feedbackUrl, landing } from "@wirelight/content/intro";
import { useEffect, useState } from "react";
import { onPhone } from "./phone";

// The landing page (ONB-01..04, 0010, 0044, 0131): every visit starts here. A still picture of a restored
// room fills the screen (decision 0114: no 3D here, so the page is light on any laptop); over it, on
// the left, the name, what Wirelight is, and the way in. Below the fold (0131): what it is and who it's
// for, pictures from the game, how it works, a real terminal session, what you'll learn, questions, and
// the way in again. All text is HTML from packages/content. The build also renders this page to static
// HTML (scripts/prerender.mjs), so search engines and link previews read it without running scripts.

type Props = {
  /** The main button: "Enter the palace", or "Play <room>" for a link to a room (0044). */
  main: string;
  onStart: (skipIntro: boolean) => void;
  /** Going in: the page fades out. */
  fading?: boolean;
};

const PHONE = onPhone();

/** On a phone: what Wirelight needs, in place of the buttons that go in. */
function PhoneNote() {
  return (
    <div className="landing-phone" role="note">
      <strong>{landing.phone.title}</strong>
      <p>{landing.phone.body}</p>
    </div>
  );
}

/** A real session in the terminal: commands after the prompt, Linux's own output under them. */
function Terminal() {
  const t = landing.terminal;
  return (
    <pre className="landing-terminal">
      {t.lines.map((line, i) =>
        "command" in line ? (
          // biome-ignore lint/suspicious/noArrayIndexKey: a fixed list in which the same command appears twice
          <span key={i} className="landing-terminal-command">
            <span className="landing-terminal-prompt">{t.prompt}</span> {line.command}
            {"\n"}
          </span>
        ) : (
          // biome-ignore lint/suspicious/noArrayIndexKey: a fixed list
          <span key={i} className="landing-terminal-output">
            {line.output}
            {"\n"}
          </span>
        ),
      )}
    </pre>
  );
}

export function LandingPage({ main, onStart, fading = false }: Props) {
  // The build's static copy of this page (prerender.tsx) is never live: its buttons wait for the app.
  const [live, setLive] = useState(false);
  useEffect(() => setLive(true), []);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Enter" && !PHONE && !fading && !(e.target instanceof HTMLButtonElement)) onStart(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onStart, fading]);

  const goIn = PHONE ? (
    <PhoneNote />
  ) : (
    <button type="button" className="landing-main" onClick={() => onStart(false)}>
      {main}
    </button>
  );

  return (
    <div
      className="landing"
      data-fading={fading ? "yes" : "no"}
      data-phone={PHONE ? "yes" : "no"}
      data-live={live ? "yes" : "no"}
    >
      <div className="landing-scene" aria-hidden="true" />

      <section className="landing-hero">
        <div className="landing-intro">
          <h1 className="landing-name">{landing.name}</h1>
          <p className="landing-headline">{landing.headline}</p>
          <p className="landing-premise">{landing.premise}</p>
          <ul className="landing-facts">
            {landing.facts.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          {PHONE ? (
            <PhoneNote />
          ) : (
            <>
              <div className="landing-actions">
                <button type="button" className="landing-main" onClick={() => onStart(false)}>
                  {main}
                </button>
                <button type="button" className="landing-skip" onClick={() => onStart(true)}>
                  {landing.skip}
                </button>
              </div>
              <p className="landing-enter">
                <kbd>{landing.enter}</kbd> {landing.enterHint}
              </p>
            </>
          )}
        </div>
        <a className="landing-more" href="#about">
          {landing.more} ↓
        </a>
      </section>

      <section className="landing-section" id="about">
        <h2>{landing.about.title}</h2>
        {landing.about.body.map((p) => (
          <p key={p} className="landing-lead">
            {p}
          </p>
        ))}
        <h3 className="landing-sub">{landing.about.forTitle}</h3>
        <ul className="landing-for">
          {landing.about.for.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>

        <h2>{landing.shots.title}</h2>
        <ul className="landing-shots">
          {landing.shots.items.map((shot) => (
            <li key={shot.src}>
              <figure>
                <img src={shot.src} alt={shot.alt} width={1280} height={720} loading="lazy" decoding="async" />
                <figcaption>{shot.caption}</figcaption>
              </figure>
            </li>
          ))}
        </ul>

        <h2>{landing.how.title}</h2>
        <ol className="landing-steps">
          {landing.how.steps.map((s) => (
            <li key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </li>
          ))}
        </ol>

        <h2>{landing.terminal.title}</h2>
        <p className="landing-lead">{landing.terminal.intro}</p>
        <Terminal />
        <h3 className="landing-sub">{landing.terminal.commandsTitle}</h3>
        <ul className="landing-commands">
          {landing.terminal.commands.map((c) => (
            <li key={c}>
              <code>{c}</code>
            </li>
          ))}
        </ul>

        <h2>{landing.learn.title}</h2>
        <p className="landing-lead">{landing.learn.intro}</p>
        <ul className="landing-regions">
          {landing.learn.regions.map((r) => (
            <li key={r.name}>
              <h3>{r.name}</h3>
              <p>{r.body}</p>
            </li>
          ))}
        </ul>

        <h2>{landing.faq.title}</h2>
        <div className="landing-faq">
          {landing.faq.items.map((item) => (
            <details key={item.q}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>

        <p className="landing-closing">{landing.closing}</p>
        {goIn}
      </section>

      <footer className="landing-footer">
        <a href={feedbackUrl} target="_blank" rel="noopener">
          {landing.footer.feedback}
        </a>
        <span aria-hidden="true">·</span>
        <a href={landing.footer.sourceUrl}>{landing.footer.source}</a>
        <span aria-hidden="true">·</span>
        <a href={landing.footer.creditsUrl}>{landing.footer.credits}</a>
        <span aria-hidden="true">·</span>
        <span>{landing.footer.licence}</span>
      </footer>
    </div>
  );
}
