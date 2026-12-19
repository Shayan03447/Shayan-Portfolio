import { useLocation } from "react-router-dom";
import { useDataBackground } from "@/shared/hooks/useDataBackground";
import useCollapse from "@/shared/hooks/useCollapse";
import useImageHoverEffects from "@/shared/utils/ImageHoverEffects";
import ParallaxEffect from "@/shared/effects/ParallaxEffect";
import ParallaxSceneEffect from "@/shared/effects/ParallaxSceneEffect";
import RevealTextEffect from "@/shared/effects/RevealTextEffect";
import AboutSvgEffect from "@/shared/effects/AboutSvgEffect";
import ScrollMoveUpEffect from "@/shared/effects/ScrollMoveUpEffect";
import ScrollSectionEffects from "@/shared/effects/ScrollSectionEffects";
import ScrollRotateMoveEffect from "@/shared/effects/ScrollRotateMoveEffect";
import AtBrandScrollEffect from "@/shared/effects/AtBrandScrollEffect";
import FadeAnimEffect from "@/shared/effects/FadeAnimEffect";
import CharAnimEffect from "@/shared/effects/CharAnimEffect";
import ScaleImageScrollEffect from "@/shared/effects/ScaleImageScrollEffect";
import AnimZoominEffect from "@/shared/effects/AnimZoominEffect";
import MagnificPopupEffect from "@/shared/effects/MagnificPopupEffect";
import { usePrefersReducedMotion } from "@/shared/hooks/usePrefersReducedMotion";
import { useEffect } from "react";

/**
 * Remount effects on route change so new page DOM is initialized.
 * Mirrors Next.js `components/layout/ClientEffects.tsx`.
 * SPA navigation doesn't remount MainLayout like Next App Router does, so we key by pathname.
 */
export default function GlobalEffects() {
  const location = useLocation();
  const key = location.pathname;

  // Hook-based effects: bind document-level handlers fresh on each route.
  useDataBackground();
  useCollapse();
  useImageHoverEffects();

  // Reduced motion: drop movement that is only decoration (parallax, rotation, marquee, cursor
  // trail, scale-on-scroll) and let the remaining reveals finish at once, so text and images are
  // simply there. Nothing here hides content: those effects only ever add movement.
  const reduced = usePrefersReducedMotion();
  useEffect(() => {
    let cancelled = false;
    import("gsap").then(({ default: gsap }) => {
      if (!cancelled) gsap.globalTimeline.timeScale(reduced ? 1000 : 1);
    });
    return () => {
      cancelled = true;
    };
  }, [reduced]);

  return (
    <>
      {!reduced && <ParallaxSceneEffect key={`scene-${key}`} />}
      {!reduced && <ParallaxEffect key={`parallax-${key}`} />}
      <RevealTextEffect key={`reveal-${key}`} />
      <AboutSvgEffect key={`about-svg-${key}`} />
      <ScrollMoveUpEffect key={`move-${key}`} />
      <ScrollSectionEffects key={`scroll-sections-${key}`} />
      {!reduced && <ScrollRotateMoveEffect key={`rotate-move-${key}`} />}
      <AtBrandScrollEffect key={`brand-scroll-${key}`} />
      <FadeAnimEffect key={`fade-${key}`} />
      {!reduced && <ScaleImageScrollEffect key={`scale-img-${key}`} />}
      <CharAnimEffect key={`char-anim-${key}`} />
      <AnimZoominEffect key={`anim-zoomin-${key}`} />
      <MagnificPopupEffect key={`magnific-${key}`} />
    </>
  );
}
