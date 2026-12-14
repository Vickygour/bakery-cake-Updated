import { Categories } from "@/components/home/Categories";
import { Hero } from "@/components/home/Hero";
import { Bestsellers, Chocolates, Combos, Decor, Essentials, Namkeen, Perks, Reviews, Ribbon, Showcase } from "@/components/home/Sections";
import { Newsletter } from "@/components/layout/Newsletter";
import { MascotGuide } from "@/components/mascot/MascotGuide";
import { SITE } from "@/lib/config";

export default function Home() {
  const jsonLd = { "@context": "https://schema.org", "@type": "Bakery", name: SITE.name, description: SITE.description, url: SITE.url };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero />
      <Ribbon />
      <Categories />
      <Bestsellers />
      <Essentials />
      <Chocolates />
      <Namkeen />
      <Decor />
      <Combos />
      <Showcase />
      <Perks />
      <Reviews />
      <Newsletter />
      <MascotGuide />
    </>
  );
}
