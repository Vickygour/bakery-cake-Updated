import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cx } from "@/lib/format";
import { Reveal } from "./Reveal";

export function SectionHeading({ eyebrow, title, text, href, linkLabel, light }: { eyebrow: string; title: string; text?: string; href?: string; linkLabel?: string; light?: boolean }) {
  return (
    <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-5">
      <div className="max-w-2xl">
        <p className={cx("eyebrow", light && "!text-butter")}>{eyebrow}</p>
        <h2 className="title mt-3">{title}</h2>
        {text && <p className={cx("mt-4 max-w-lg", light ? "text-cream/75" : "text-mocha")}>{text}</p>}
      </div>
      {href && (
        <Link href={href} className={cx("group inline-flex min-h-11 items-center gap-2 border-b-2 border-current text-sm font-bold", light ? "text-butter" : "text-cocoa")}>
          {linkLabel ?? "View all"} <ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden />
        </Link>
      )}
    </Reveal>
  );
}
