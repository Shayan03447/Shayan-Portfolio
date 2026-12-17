import { Outlet } from "react-router-dom";
import { useEffect } from "react";
import Header5 from "@/shared/header/Header5";
import Footer5 from "@/shared/footer/Footer5";
import GlobalEffects from "@/shared/effects/GlobalEffects";
import ThemeRouteSync from "@/shared/effects/ThemeRouteSync";
import BackToTop from "@/shared/elements/BackToTop";
import SmoothScrollEffect from "@/shared/effects/SmoothScrollEffect";

export type MainLayoutProps = {
  mainClass?: string;
};

export default function MainLayout({ mainClass = "bg-neutral-0" }: MainLayoutProps) {
  // Sticky header on scroll
  useEffect(() => {
    const el = document.getElementById("header-sticky");
    if (!el) return;
    const onScroll = () => {
      el.classList.toggle("header-sticky", window.scrollY >= 20);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div className="px-blur-bottom" />
      <SmoothScrollEffect />
      <GlobalEffects />
      <ThemeRouteSync />
      <Header5 />

      <div id="smooth-wrapper">
        <div id="smooth-content" className="z-index-3">
          <main className={mainClass}>
            <Outlet />
          </main>
          <Footer5 />
        </div>
      </div>

      <BackToTop />
    </>
  );
}
