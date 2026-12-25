import Image from "next/image";

export default function DemoIcon({ id }: { id: string }) {
  const extension = id === "youtube" || id === "github-dark" ? "svg" : "png";
  const src = id === "site" ? "/icon-512.png" : "/demo/icons/" + id + "." + extension;
  return <Image src={src} alt="" width={32} height={32} unoptimized />;
}
