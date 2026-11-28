import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import SectionWrapper from "@/components/ui/SectionWrapper";
import BlogListClient from "@/components/blog/BlogListClient";
import { getAllPosts } from "@/lib/blog";
import JsonLd from "@/components/seo/JsonLd";
import { pageAlternates, breadcrumbJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Blog",
  description: "Science, policy, farmer stories, and founder updates from the Terrasols team.",
  alternates: pageAlternates("/blog"),
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Blog", path: "/blog" }])} />
      <PageHero eyebrow="Blog" title="Notes From the Field and the Lab" />
      <SectionWrapper className="bg-soil-black py-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <BlogListClient posts={posts} />
        </div>
      </SectionWrapper>
    </>
  );
}
