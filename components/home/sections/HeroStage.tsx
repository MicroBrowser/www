"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { storySteps } from "./FocusStory";
import BrowserDemo from "./BrowserDemo";
import { Clouds } from "./clouds";
import styles from "./HeroStage.module.css";

export default function HeroStage({ children }: { children: ReactNode }) {
  const [step, setStep] = useState(0);
  const track = useRef<HTMLElement>(null);

  function goToChapter(index: number) {
    const scene = track.current!;
    const travel = scene.offsetHeight - scene.querySelector<HTMLElement>("[data-stage]")!.offsetHeight;
    if (travel <= 0) {
      setStep(index);
      return;
    }
    const progress = index === 0 ? .16 : .21 + .75 * (index - .25) / (storySteps.length - 1);
    window.scrollBy({ top: scene.getBoundingClientRect().top + travel * progress, behavior: "instant" });
  }

  useEffect(() => {
    const scene = track.current!;
    const stage = scene.querySelector<HTMLElement>("[data-stage]")!;
    const copy = scene.querySelector<HTMLElement>("[data-copy]")!;
    const lens = scene.querySelector<HTMLElement>("[data-lens]")!;
    const motion = matchMedia("(prefers-reduced-motion: reduce), (max-height: 560px)");
    let frame = 0, distance = 0, travel = 0;
    const clamp = (value: number) => Math.max(0, Math.min(1, value));
    const ease = (value: number) => value * value * (3 - 2 * value);

    function paint() {
      frame = 0;
      const bounds = scene.getBoundingClientRect();
      const progress = travel ? clamp(-bounds.top / travel) : 0;
      const intro = ease(clamp(progress / .14));
      const chapter = clamp((progress - .21) / .75);
      const playhead = chapter * (storySteps.length - 1);
      const index = Math.min(storySteps.length - 2, Math.floor(playhead));
      // Let the pointer settle before the next action, even when scrolling back.
      const reach = ease(clamp((playhead - index) / .7));
      lens.style.setProperty("--reach", String(reach));
      if (travel) setStep(progress < .21 ? 0 : index + 1);
      const dusk = ease(clamp((progress - .89) / .11));
      // Match the speed of the page when the sticky stage releases.
      const exit = clamp((progress - .95) / .05);
      const lift = distance * intro + travel * .025 * exit * exit;
      copy.style.opacity = String(1 - ease(clamp(progress / .095)));
      copy.style.transform = "translateY(" + (-80 * intro) + "px)";
      copy.inert = progress >= .095;
      lens.style.transform = "translateY(" + (-lift) + "px) scale(" + (.96 + .04 * intro - .025 * ease(exit)) + ")";
      stage.style.setProperty("--dusk", String(dusk));
      document.documentElement.toggleAttribute("data-past-sky",
        travel ? dusk >= .5 : bounds.bottom <= 70);
    }

    function read() {
      if (!frame) frame = requestAnimationFrame(paint);
    }
    function resize() {
      cancelAnimationFrame(frame);
      travel = motion.matches ? 0 : Math.max(0, scene.offsetHeight - stage.offsetHeight);
      distance = Math.max(0, lens.offsetTop - (stage.offsetHeight - lens.offsetHeight - 36) / 2);
      paint();
    }
    const observer = new ResizeObserver(resize);
    observer.observe(scene);
    observer.observe(stage);
    observer.observe(copy);
    observer.observe(lens);
    resize();
    motion.addEventListener("change", resize);
    window.addEventListener("pageshow", resize);
    window.addEventListener("scroll", read, { passive: true });
    return () => {
      document.documentElement.removeAttribute("data-past-sky");
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("pageshow", resize);
      window.removeEventListener("scroll", read);
      motion.removeEventListener("change", resize);
    };
  }, []);

  return (
    <section id="hero" ref={track} className={styles.track}>
      <div className={styles.stage} data-stage>
        <Clouds />
        <div className={styles.copy} data-copy>{children}</div>
        <div className={styles.lens} data-lens data-chapter={step}>
          <div className="hero-window aspect-[1.6] overflow-hidden rounded-[1.4%/2.2%]  [container-type:inline-size]">
            <BrowserDemo step={step} />
          </div>
          <div className={styles.under}>
            <p className={styles.caption} aria-live="polite"><span key={step}>{storySteps[step].caption}</span></p>
            <nav className={styles.steps} aria-label="Demo chapters">
              {storySteps.map(({ caption }, index) => (
                <button type="button" key={caption} aria-label={caption} title={caption}
                  aria-current={step === index ? "step" : undefined}
                  onClick={() => goToChapter(index)} />
              ))}
            </nav>
          </div>
        </div>
      </div>
    </section>
  );
}
