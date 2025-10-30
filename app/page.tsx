import { HeroSection } from "@/components/home/hero-section"
import { CategoriesGrid } from "@/components/home/categories-grid"
import { FeaturedItems } from "@/components/home/featured-items"
import { HowItWorks } from "@/components/home/how-it-works"
import { Testimonials } from "@/components/home/testimonials"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <CategoriesGrid />
      <FeaturedItems />
      <HowItWorks />
      <Testimonials />
      <Footer />
    </div>
  )
}
