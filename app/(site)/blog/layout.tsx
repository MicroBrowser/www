import css from "./blog.module.css";

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return <main id="main" className="mx-auto w-full max-w-[var(--site-width)] flex-1 px-4 md:px-8 xl:px-14">
    <div className={css.frame}>{children}</div>
  </main>;
}
