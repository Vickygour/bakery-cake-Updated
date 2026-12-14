"use client";
import { useState } from "react";
import { Send } from "lucide-react";
import { SITE } from "@/lib/config";
import { whatsappUrl } from "@/lib/whatsapp";

/** There is no mailing backend, so sign-up is confirmed by the customer over WhatsApp. */
export function Newsletter() {
  const [email, setEmail] = useState("");
  const [link, setLink] = useState("");
  return (
    <section id="newsletter" data-mascot="newsletter" className="shell py-16">
      <div className="grain rounded-[2.5rem] bg-butter px-6 py-14 text-center sm:px-12">
        <p className="eyebrow">The Utsav list</p>
        <h2 className="title mx-auto mt-3 max-w-2xl">First slice of every new flavour</h2>
        <p className="mx-auto mt-4 max-w-md text-mocha">Join for seasonal menus and birthday offers. You confirm by sending us a short WhatsApp message.</p>
        <form className="mx-auto mt-8 flex max-w-lg flex-col gap-3 sm:flex-row" onSubmit={(e) => {
          e.preventDefault();
          const url = whatsappUrl(`Hi ${SITE.name}! Please add ${email.trim()} to your updates list.`);
          setLink(url);
          window.open(url, "_blank", "noopener,noreferrer");
        }}>
          <label htmlFor="news-email" className="sr-only">Email address</label>
          <input id="news-email" type="email" required autoComplete="email" value={email} onChange={(e) => { setEmail(e.target.value); setLink(""); }} placeholder="you@example.com" className="field !mt-0 flex-1 !rounded-full !px-6" />
          <button type="submit" className="btn-primary">Join <Send className="size-4" aria-hidden /></button>
        </form>
        <p role="status" className="mt-3 min-h-6 text-sm font-semibold">{link && <>Almost done: press send in WhatsApp. <a href={link} target="_blank" rel="noopener noreferrer" className="underline">Open it again</a></>}</p>
      </div>
    </section>
  );
}
