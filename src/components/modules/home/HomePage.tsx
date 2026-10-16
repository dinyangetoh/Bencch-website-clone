import { HomeIllustrationAnimator } from "./partials/HomeIllustrationAnimator";
import { HomeHero } from "./partials/HomeHero";
import { HomeAudiences } from "./partials/HomeAudiences";
import { HomeFeatures } from "./partials/HomeFeatures";
import { HomeWorkflow } from "./partials/HomeWorkflow";
import { HomeTestimonials } from "./partials/HomeTestimonials";
import { HomeCallToAction } from "./partials/HomeCallToAction";

export function HomePage() {
  return (
    <main id="main-content" className="home-page">
      <HomeIllustrationAnimator />
      <HomeHero />
      <HomeAudiences />
      <HomeFeatures />
      <HomeWorkflow />
      <HomeTestimonials />
      <HomeCallToAction />
    </main>
  );
}
