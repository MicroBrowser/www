import Image from "next/image";
import styles from "./FocusStory.module.css";

type Scene = { title: string; address: string; caption: string; tab?: number };
const trip = { title: "Valley Guide", address: "valley.example/trails" };
export const storySteps: Scene[] = [
  { title: "New Tab", address: "Search or enter URL", caption: "Plan a morning hike with Micro." },
  { ...trip, caption: "You have an hour before breakfast. Which hike fits?" },
  { title: "Time", address: "Time", caption: "Give yourself 25 minutes to decide. Put YouTube on hold." },
  { title: "Time", address: "youtube.com", tab: 1, caption: "YouTube can wait. It unlocks when your focus round ends." },
  { ...trip, caption: "Click the signup box to hide it." },
  { ...trip, caption: "Now both hikes fit. The signup stays hidden next time." },
  { ...trip, caption: "Drag the one-mile loop to the top for your next visit." },
  { ...trip, caption: "Jot down the trail and meeting time without leaving the guide." },
  { ...trip, caption: "One mile fits. Check it off beside the guide." },
  { ...trip, caption: "Check it off. Your route is saved in Notes." },
  { ...trip, caption: "Lower Yosemite Fall at eight. Breakfast at nine." },
];

function Capture({ name, alt }: { name: string; alt: string }) {
  return <Image key={name} className={styles.capture} src={"/story/" + name + ".webp"}
    alt={alt} fill unoptimized loading="eager" draggable={false} />;
}

export default function FocusStory({ step }: { step: number }) {
  const tasks = step <= 1 || step >= 8;
  return <div className={styles.story} data-step={step} aria-hidden={step === 0}>
    <div className={styles.focus} data-active={step === 2}>
      <Capture name="time" alt="Time set for 25 minutes with YouTube blocked" />
    </div>
    <div className={styles.focus} data-active={step === 3}>
      <Capture name="blocked" alt="YouTube is unavailable until Focus ends" />
    </div>
    <div className={styles.split} data-active={step !== 2 && step !== 3} data-open={tasks}>
        <section className={styles.guide} data-step={step || 1}>
          <small>Valley Guide　 /　 Yosemite</small>
          <h3>Morning hikes</h3>
          <div className={styles.mountain} />
          <div className={styles.promo}>Get our weekly newsletter <b>Subscribe</b></div>
          <div className={styles.route}>Mirror Lake<small>Moderate · 5 mi loop</small></div>
          <div className={styles.route}>Lower Yosemite Fall<small>Easy · 1 mi loop</small></div>
        </section>
        <aside className={styles.note} data-active={step === 7}><Capture name="notes" alt="Floating Saturday note with the trail and meeting time" /></aside>
        <div className={styles.tasks} aria-hidden={!tasks}>
          <Capture name={step <= 1 ? "draft" : step < 9 ? "tasks" : "done"}
            alt={step >= 9 ? "Choose a morning hike is completed" : "Today’s tasks include choosing a morning hike"} />
        </div>
      </div>
    <div aria-hidden="true" className={styles.pointer}>
      <svg viewBox="0 0 24 28" fill="#181922" stroke="white" strokeWidth="1.8" strokeLinejoin="round">
        <path d="M2 2 21 15l-8 .8 4.5 8-4 2.1-4.3-8.1L3 24Z" />
      </svg>
    </div>
    {step >= 4 && <div className={styles.toast}>{step === 10 ? "Focus session complete." :
      <><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <circle cx="12" cy="14" r="8"/><path d="M12 14V9 M9 2h6 M12 2v4"/></svg>
        Focus　{["18:04","12:21","08:32","03:14","00:03","00:01"][step - 4]}</>}</div>}
  </div>;
}
