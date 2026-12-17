import { Navigate, Route, Routes } from "react-router-dom";
import MainLayout from "@/layouts/MainLayout";
import Archive4Page from "@/pages/Archive4Page";
import BlogDetailsPage from "@/pages/BlogDetailsPage";
import CaseStudiesPage from "@/pages/CaseStudiesPage";
import Contact2Page from "@/pages/Contact2Page";
import Home5Page from "@/pages/Home5Page";
import NotFoundPage from "@/pages/NotFoundPage";
import Portfolio3Page from "@/pages/Portfolio3Page";
import PortfolioDetails3Page from "@/pages/PortfolioDetails3Page";

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home5Page />} />
        <Route path="/index-5" element={<Navigate to="/" replace />} />
        <Route path="/archive-4" element={<Archive4Page />} />
        <Route path="/blog-details" element={<BlogDetailsPage />} />
        <Route path="/blog-details/:slug" element={<BlogDetailsPage />} />
        <Route path="/contact-2" element={<Contact2Page />} />
        <Route path="/portfolio-3" element={<Portfolio3Page />} />
        <Route path="/portfolio-details-3" element={<PortfolioDetails3Page />} />
        <Route path="/portfolio-details-3/:slug" element={<PortfolioDetails3Page />} />
        <Route path="/case-studies" element={<CaseStudiesPage />} />
        <Route path="/case-studies/:slug" element={<PortfolioDetails3Page kind="case-study" />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
