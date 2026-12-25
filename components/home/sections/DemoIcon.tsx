import Image from "next/image";

const symbols: Record<string, [string, string]> = {
  calendar: ["#cb493e", "M4 6h16v14H4zM4 10h16M8 4v4m8-4v4M9 14h1m4 0h1"],
  docs: ["#386ada", "M6 4h8l4 4v12H6zM10 10h3m-3 4h5m-5 3h3"],
  notion: ["#555269", "M5 4h14v16H5zM9 4v16m3-11h4m-4 4h4"],
  figma: ["#a5448c", "M5 15 16 4l4 4L9 19l-5 1zM13 7l4 4"],
  maps: ["#287c71", "M12 21q-7-7-7-11a7 7 0 1 1 14 0q0 4-7 11ZM14 10a2 2 0 1 1-4 0 2 2 0 1 1 4 0Z"],
  trail: ["#397446", "M3 18l7-13 4 8 3-5 4 10ZM7 11l3 1 2-2"],
  food: ["#ba591e", "M5 5v5q3 4 6 0V5M8 5v15m10 0V4q-5 3-4 9h4"],
  met: ["#963748", "M3 9l9-5 9 5ZM6 12v5m6-5v5m6-5v5M4 20h16"],
  spotify: ["#277959", "M9 16V6l10-2v10M9 10l10-2M9 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm10-2a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"],
  video: ["#cf484b", "M9 6l9 6-9 6Z"],
  book: ["#5656be", "M12 7Q8 4 3 5v13q5-1 9 2 4-3 9-2V5q-5-1-9 2Zm0 0v13"],
  code: ["#394456", "m8 8-4 4 4 4m8-8 4 4-4 4m-3-11-2 14"],
};

export default function DemoIcon({ id }: { id: string }) {
  if (id === "site") return <Image src="/icon-512.png" width={32} height={32} alt="" />;
  const [fill, path] = symbols[id] ?? symbols.code;
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" data-demo-icon="" aria-hidden="true">
      <rect width="24" height="24" rx="6" fill={fill} />
      <path d={path} fill="none" stroke="white" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
