import PageMeta from "@/seo/PageMeta";
import { BlogPostProvider } from "@/shared/sections/blog-details/BlogPostContext";
import Section1 from "@/shared/sections/blog-details/Section1";

export default function BlogDetailsPage() {
  return (
    <BlogPostProvider>
      <PageMeta title="Shayan - Blog" />
      <Section1 />
    </BlogPostProvider>
  );
}
