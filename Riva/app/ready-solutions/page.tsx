import PageTitle from "@/components/ui/PageTitle";
import BlogShowcaseSection from "@/components/features/ready-solutions/BlogShowcaseSection";
import { blogsData } from "@/data/blogs/blogs";

export const metadata = {
  title: "Ready Solutions | Riva Scientific",
  description:
    "Explore our ready-to-use solutions, insights, and resources designed to help your business succeed.",
};

export default function ReadySolutionsPage() {
  return (
    <div className="ready-solutions-page w-full bg-white">
      <PageTitle
        title="Ready Solutions"
        breadcrumb={{
          parent: "Home",
          current: "Ready Solutions",
        }}
        background="/assets/page-banner-1.jpg"
      />

      <BlogShowcaseSection blogs={blogsData} />
    </div>
  );
}

