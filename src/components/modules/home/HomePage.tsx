import { HomePreviewMotion } from "./partials/HomePreviewMotion";
import { HomeHero } from "./partials/HomeHero";
import { HomeAudiences } from "./partials/HomeAudiences";
import { HomeFeatures } from "./partials/HomeFeatures";
import { HomeWorkflow } from "./partials/HomeWorkflow";
import { HomeTestimonials } from "./partials/HomeTestimonials";
import { HomeClosing } from "./partials/HomeClosing";

export function HomePage() {
  return (
    <main id="main-content" className="home-page">
      <HomePreviewMotion />
      <HomeHero />
      <HomeAudiences />
      <HomeFeatures />
      <HomeWorkflow />
      <HomeTestimonials />
      <HomeClosing />
    </main>
  );
}
