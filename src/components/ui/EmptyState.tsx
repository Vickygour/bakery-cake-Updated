import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

export function EmptyState({ title, text, image = "/products/rose-vanilla-cupcakes.webp", children, compact }: { title: string; text: string; image?: string; children?: ReactNode; compact?: boolean }) {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center py-10 text-center">
      <Image src={image} alt="" width={compact ? 160 : 240} height={compact ? 160 : 240} className="bob" />
      <h2 className="mt-4 text-3xl">{title}</h2>
      <p className="mt-2 text-mocha">{text}</p>
      <div className="mt-6">{children ?? <Link href="/shop" className="btn-primary">Browse the shop</Link>}</div>
    </div>
  );
}
