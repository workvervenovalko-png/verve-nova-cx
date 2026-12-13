import { HeroSection } from "@/components/sections/hero-section";
import { AboutStrip } from "@/components/sections/about-strip";
import { SelectedWork } from "@/components/sections/selected-work";
import { CapabilitiesSection } from "@/components/sections/capabilities-section";
import { PricingSection } from "@/components/sections/pricing-section";
import { OperationsAndFaq } from "@/components/sections/faq-and-stack";
import { LatestBlogsSection } from "@/components/sections/latest-blogs-section";
import { getPublicCxBlogs } from "@/lib/blogs";

export const revalidate = 300;

export default async function HomePage() {
  const latestBlogs = (await getPublicCxBlogs()).slice(0, 3);

  return (
    <>
      <HeroSection />
      <AboutStrip />
      <SelectedWork limit={3} />
      <CapabilitiesSection />
      <PricingSection />
      <OperationsAndFaq />
      <LatestBlogsSection posts={latestBlogs} />
    </>
  );
}
