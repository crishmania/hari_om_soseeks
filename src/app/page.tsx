import { Hero } from "@/components/Hero";
import { FeaturedSection } from "@/components/FeaturedSection";
import { CategoriesSection } from "@/components/CategoriesSection";
import { StorySection } from "@/components/StorySection";
import { NewsletterSection } from "@/components/NewsletterSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedSection />
      <CategoriesSection />
      <StorySection />
      <NewsletterSection />
    </>
  );
}
