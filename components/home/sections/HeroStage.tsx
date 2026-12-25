"use client";

import { useEffect, useRef, type ReactNode } from "react";
import BrowserDemo from "./BrowserDemo";
import { Clouds } from "./clouds";
import styles from "./HeroStage.module.css";



export default function HeroStage({ children }: { children: ReactNode }) {
  const track = useRef<HTMLElement>(null);

  useEffect(() => {
    const scene = track.current!;
    const stage = scene.querySelector<HTMLElement>("[data-stage]")!;
    const copy = scene.querySelector<HTMLElement>("[data-copy]")!;
    const lens = scene.querySelector<HTMLElement>("[data-lens]")!;
    const motion = matchMedia("(prefers-reduced-motion: reduce), (max-height: 560px)");
    let frame = 0, last = 0, distance = 0, height = 1;
    let goal = 0, position = 0;

    function tick(time: number) {
      const dt = last ? Math.min(.05, (time - last) / 1000) : 1 / 60;
      last = time;
      const step = (goal - position) * (1 - Math.exp(-dt * 9));
      position += Math.min(2.2 * dt, Math.max(-2.2 * dt, step));
      const moving = Math.abs(goal - position) > .0005;
      if (!moving) position = goal;
      const intro = Math.min(1, position / .85);
      copy.style.opacity = String(Math.max(0, 1 - intro * 1.9));
      copy.style.transform = "translateY(" + (-80 * intro) + "px)";
      copy.inert = intro > .55;
      lens.style.transform = "translateY(" + (-distance * intro) + "px) scale(" + (.96 + .04 * intro) + ")";
      stage.style.setProperty("--dusk", String(Math.max(0, Math.min(1, (position - 2.05) / .65))));
      frame = moving ? requestAnimationFrame(tick) : 0;
      if (!frame) last = 0;
    }

    function read() {
      goal = motion.matches ? 0 : Math.max(0, Math.min(2.7, -scene.getBoundingClientRect().top / height));
      document.documentElement.toggleAttribute("data-past-sky", scene.getBoundingClientRect().bottom < window.innerHeight * 1.25);
      if (!frame) frame = requestAnimationFrame(tick);
    }
    function resize() {
      height = stage.clientHeight || 1;
      distance = Math.max(0, lens.offsetTop - (height - lens.offsetHeight) / 2);
      read();
      position = goal;
    }
    const observer = new ResizeObserver(resize);
    observer.observe(stage);
    observer.observe(copy);
    observer.observe(lens);
    resize();
    motion.addEventListener("change", resize);
    window.addEventListener("scroll", read, { passive: true });
    return () => {
      document.documentElement.removeAttribute("data-past-sky");
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", read);
      motion.removeEventListener("change", resize);
    };
  }, []);

  return (
    <section id="hero" ref={track} className={styles.track}>
      <div className={styles.stage} data-stage>
        <Clouds />
        <div className={styles.copy} data-copy>{children}</div>
        <div className={styles.lens} data-lens>
          <div className="hero-window aspect-[1.6] overflow-hidden rounded-[1.4%/2.2%]  [container-type:inline-size]">
            <BrowserDemo />
          </div>
        </div>
      </div>
    </section>
  );
}
