import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { byCategory, categories } from "@/data/products";
import { cx } from "@/lib/format";

export function Categories() {
  return (
    <section id="categories" data-mascot="categories" className="shell py-20 lg:py-28">
      <SectionHeading eyebrow="Shop by category" title="One party, seven delicious aisles" href="/shop" linkLabel="See everything" />
      <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-5">
        {categories.map((c, i) => (
          <li key={c.id} className={cx(i === 0 && "col-span-2 lg:row-span-2")}>
            <Reveal delay={(i % 4) * 0.06} className="h-full">
              <Link href={`/shop?category=${c.id}`} data-point={i === 0 ? "" : undefined} className="group relative flex h-full min-h-60 flex-col overflow-hidden rounded-[2rem] p-5 transition duration-500 hover:shadow-lift" style={{ background: c.tint }}>
                <span className="flex items-start justify-between gap-2">
                  <span><span className={cx("block font-display leading-tight", i === 0 ? "text-4xl lg:text-5xl" : "text-xl sm:text-2xl")}>{c.name}</span><span className="mt-1 block text-xs text-mocha">{byCategory(c.id).length} treats</span></span>
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-milk transition group-hover:rotate-45 group-hover:bg-cocoa group-hover:text-cream"><ArrowUpRight className="size-5" aria-hidden /></span>
                </span>
                {i === 0 && <span className="mt-3 max-w-60 text-sm text-mocha">{c.blurb}</span>}
                <span className={cx("relative mt-auto block w-full flex-1", i === 0 ? "min-h-72" : "min-h-32")}>
                  <Image src={c.image} alt="" fill sizes={i === 0 ? "(max-width:1024px) 100vw, 600px" : "(max-width:1024px) 50vw, 300px"} className="object-contain transition duration-700 group-hover:scale-110" />
                </span>
              </Link>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
