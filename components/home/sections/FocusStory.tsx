import styles from "./FocusStory.module.css";

type Scene = { title: string; address: string; duration: number; tab?: number };
const trip = { title: "Valley Guide", address: "valley.example/trails" };
export const storySteps: Scene[] = [
  { title: "New Tab", address: "Search or enter URL", duration: 1400 },
  { title: "Tasks", address: "Tasks", duration: 2500 },
  { title: "Time", address: "Time", duration: 2250 },
  { title: "Time", address: "youtube.com", tab: 1, duration: 1650 },
  { ...trip, duration: 1600 },
  { ...trip, duration: 1400 },
  { ...trip, duration: 1550 },
  { ...trip, duration: 2900 },
  { ...trip, duration: 1350 },
  { ...trip, duration: 1450 },
  { ...trip, duration: 2400 },
];

function Tasks({ step }: { step: number }) {
  return <section className={styles.tasks}>
    <small>Tasks</small>
    <h3>Today</h3>
    <div data-done={step >= 9}><i>{step >= 9 && "✓"}</i><span className={step === 1 ? styles.type : undefined}>Choose a morning hike</span></div>
    <div><i />Pack water</div>
    <div><i />Charge camera</div>
  </section>;
}

export default function FocusStory({ step }: { step: number }) {
  return <div className={styles.story} aria-hidden="true">
    {step === 1 ? <Tasks step={step} /> : step === 2 ?
      <section className={styles.clock}>
        <small>Time · Focus</small><strong>25:00</strong>
        <b>Start focus</b><p>Blocked during focus · youtube.com</p>
      </section> : step === 3 ?
      <section className={styles.clock}>
        <small>youtube.com</small><h3>Site blocked during Focus</h3>
      </section> :
      <div className={styles.split} data-open={step >= 8}>
        <section className={styles.guide} data-step={step}>
          <small>Valley Guide　 /　 Yosemite</small>
          <h3>Morning hikes</h3>
          <div className={styles.promo}>Get our weekly newsletter <b>Subscribe</b></div>
          <div className={styles.route}>Mirror Lake<small>Moderate · 5 mi loop</small></div>
          <div className={styles.route}>Lower Yosemite Fall<small>Easy · 1 mi loop</small></div>
        </section>
        {step === 7 && <aside className={styles.note}><small>Notes　　 ·　　 Weekend</small><h3>Saturday</h3><p className={styles.type}>Lower Yosemite Fall at 8 am</p></aside>}
        {step >= 8 && <Tasks step={step} />}
      </div>}
    {step >= 3 && <div key={step === 10 ? "end" : "time"} className={styles.toast}>{step === 10 ? "✓　Focus session complete" : "◷　" + ["24:58","18:04","12:21","08:32","03:14","00:03","00:01"][step - 3]}</div>}
  </div>;
}
