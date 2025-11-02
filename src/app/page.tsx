import AboutUsSection from "@/components/about-us-section";
import CorporateProfile from "@/components/corporate-profile";
import ContactSection from "@/components/contact-section";
import FounderSection from "@/components/founder-section";
import HeroSlider from "@/components/hero-slider";
import MediaShowcase from "@/components/media-showcase";
import OngoingProjectsMarquee from "@/components/ongoing-projects-marquee";
import ProjectsGrid from "@/components/projects-grid";

export default function Home() {
  return (
    <>
      <HeroSlider />
      <FounderSection />
      <AboutUsSection />
      <CorporateProfile />
      <OngoingProjectsMarquee />
      <ProjectsGrid />
      <MediaShowcase />
      <ContactSection />
    </>
  );
}
