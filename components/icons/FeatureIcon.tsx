const paths: Record<string, string> = {
  tabs: "M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2ZM3 10h18M9 10v11M7 2h10",
  pages: "M5 4h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2ZM12 4v16",
  search: "M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Zm-2 5 6 6",
  organize: "M21 12a9 9 0 1 1-9-9m0 5v4l3 2m0-9 2 2 4-4",
  blocking: "M12 2 4 5v6q0 7 8 11 8-4 8-11V5ZM8.5 12l2.5 2.5 5-5",
  rendering: "M4 19a10 10 0 1 1 16 0ZM12 15l5-6M6 13h1m5-7v1",
  performance: "M20.5 14A9 9 0 0 1 10 3.5 9 9 0 1 0 20.5 14ZM16 3v6m-3-3h6",
  notes: "M14 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-9ZM14 3v7h7M7 13h9M7 17h6",
  library: "M5 21V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16l-7-4.5ZM9 8h6",
  profiles: "M15 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM3 20a8 6 0 0 1 16 0M19 4a5 5 0 0 1 0 8",
  pets: "M6 17q6-12 12 0c2 7-4 3-6 3s-8 4-6-3ZM10 6a1.7 2.5 0 1 1-3.4 0A1.7 2.5 0 1 1 10 6Zm7.4 0A1.7 2.5 0 1 1 14 6a1.7 2.5 0 1 1 3.4 0ZM4 10v2m16-2v2",
  "companion-search": "M3 6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-9l-5 3v-3a2 2 0 0 1-2-2ZM14 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm-1 2 3 3",
  appearance: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM12 3v18m3-14v10m3-7v4",
  windows: "M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm2 5h.1M10 10h.1M14 10h.1M18 10h.1M8 15h8",
  faq: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM9.5 9a2.6 2.6 0 1 1 4 2.2Q12 12 12 13.5M12 17h.01",
};

export default function FeatureIcon({ name, size = 18 }: { name: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  );
}
