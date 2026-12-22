"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";

export default function SectionLink(props: ComponentProps<"a"> & { href: string }) {
  const pathname = usePathname();
  // Native anchors scroll again even if the hash is unchanged.
  if (props.href.startsWith(pathname + "#")) return <a {...props} />;
  return <Link {...props} />;
}
