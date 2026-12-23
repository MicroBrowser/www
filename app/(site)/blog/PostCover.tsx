import Image from "next/image";
import { BrowserPreview } from "@/components/home/sections/BrowserPreview";
import type { Post } from "@/content/posts";

export default function PostCover({ name, sizes, priority }: { name: Post["image"]; sizes: string; priority?: boolean }) {
  const art = {
    pets: "Rusty, Maple and Mochi", desktop: "Rusty at the edge of a window", quiet: "Maple the cat",
    voice: "Mochi and a voice waveform", history: "Rusty beside a clock",
    scroll: "Scroll paints fell from 122 to 13", tabs: "Tab switching GPU-process CPU fell from 969 to 414 ms",
    resize: "Rapid resize GPU-process CPU fell from 1,070 to 1,023 ms",
  };
  if (name in art) return <Image alt={art[name as keyof typeof art]} src={"/stories/" + name + ".svg"}
    width={1000} height={550} unoptimized priority={priority} className="h-auto w-full" />;
  if (name === "new-tab" || name === "search" || name === "performance")
    return <BrowserPreview name={name} sizes={sizes} priority={priority} />;

  if (name === "notes" || name === "focus") {
    const notes = name === "notes";
    return (
      <div aria-hidden="true" className={"grid aspect-[1.82] place-items-center bg-gradient-to-br text-ink [container-type:inline-size] " + (notes ? "from-[light-dark(#e0e7ff,#312e81)] to-[light-dark(#ddd6fe,#693dd7)]" : "from-[light-dark(#ccfbf1,#042f2e)] to-[light-dark(#a7f3d0,#047857)]")}>
        <div className="flex items-center gap-[3cqw]">
          {(notes ? ["Ctrl","Alt","N"] : ["Ctrl","Shift","F"]).map(key =>
            <kbd key={key} className="rounded-[3cqw] border border-ink/20 bg-card/25 px-[4cqw] py-[2.5cqw] font-sans text-[7cqw] shadow-[0_1cqw_0_#0003]">{key}</kbd>)}
        </div>
      </div>
    );
  }
  return ["dark", "light"].map(theme => (
    <Image key={theme} alt={name === "split" ? "Two pages side by side in Micro" : "MicroBrowser " + name.slice(8) + " settings"}
      src={"/demo/" + name + "-" + theme + ".webp"} className={"h-auto w-full preview-" + theme}
      width={1200} height={660} sizes={sizes} />
  ));
}
