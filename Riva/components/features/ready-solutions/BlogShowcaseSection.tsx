"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import HeadingIcon from "@/components/ui/HeadingIcon";
import { useIsMobile } from "@/hooks/useIsMobile";

interface Blog {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  author: string;
  date: string;
  image: string;
  category: string;
  tags: string[];
  readTime: string;
  featured?: boolean;
  published?: boolean;
}

interface BlogShowcaseSectionProps {
  blogs: Blog[];
}

export default function BlogShowcaseSection({ blogs }: BlogShowcaseSectionProps) {
  const isMobile = useIsMobile();
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Get unique categories
  const categories = ["All", ...Array.from(new Set(blogs.map((blog) => blog.category)))];

  // Filter blogs
  const filteredBlogs = blogs.filter((blog) => {
    const matchesCategory = selectedCategory === "All" || blog.category === selectedCategory;
    const matchesSearch =
      searchQuery === "" ||
      blog.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      blog.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      blog.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch && blog.published;
  });

  // Featured blogs
  const featuredBlogs = blogs.filter((blog) => blog.featured && blog.published).slice(0, 3);

  return (
    <section className="w-full bg-white py-10 md:py-16 lg:py-20">
      <div className="w-full max-w-[2400px] mx-auto px-4 sm:px-5 md:px-6 lg:px-[5%] xl:px-[6%] 2xl:px-[7%] 3xl:px-[8%]">
        {/* Header */}
        <div className="text-center mb-8 md:mb-12">
          <div className="flex items-center justify-center gap-2 mb-4 md:mb-6">
            <HeadingIcon width={47} height={13} color="#2B4DFF" />
            <h4 className="text-[#2B4DFF] font-medium uppercase tracking-wide text-sm md:text-[16px] lg:text-lg px-3 py-1 bg-[#2B4DFF] text-white rounded">
              Solutions & Insights
            </h4>
            <HeadingIcon width={47} height={13} color="#2B4DFF" className="rotate-180" />
          </div>
          <h2 className="text-[#0A165E] text-[28px] md:text-[42px] lg:text-[48px] font-bold mb-4">
            Ready Solutions for Your Business
          </h2>
          <p className="text-gray-600 text-base md:text-lg max-w-3xl mx-auto">
            Discover our collection of ready-to-use solutions, expert insights, and resources
            designed to help your business succeed.
          </p>
        </div>

        {/* Search and Filter */}
        <div className="mb-8 md:mb-12 flex flex-col md:flex-row gap-4 md:gap-6">
          {/* Search Bar */}
          <div className="flex-1 relative">
            <input
              type="text"
              placeholder="Search solutions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-3 md:py-4 border-2 border-gray-200 rounded-lg focus:border-[#2B4DFF] focus:outline-none text-sm md:text-base"
            />
            <svg
              className="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 md:gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 md:py-3 rounded-lg text-sm md:text-base font-medium transition-all duration-300 ${
                  selectedCategory === category
                    ? "bg-[#2B4DFF] text-white shadow-lg"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Featured Blogs Section */}
        {featuredBlogs.length > 0 && (
          <div className="mb-12 md:mb-16">
            <h3 className="text-[#0A165E] text-xl md:text-2xl font-bold mb-6 md:mb-8">
              Featured Solutions
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {featuredBlogs.map((blog, index) => (
                <motion.article
                  key={blog.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden group"
                >
                  <Link href={`/ready-solutions/${blog.slug}`}>
                    <div className="relative w-full h-48 md:h-56 overflow-hidden">
                      <Image
                        src={blog.image}
                        alt={blog.title}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-300"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                      <div className="absolute top-4 left-4">
                        <span className="bg-[#2B4DFF] text-white px-3 py-1 rounded-full text-xs font-medium">
                          Featured
                        </span>
                      </div>
                    </div>
                    <div className="p-5 md:p-6">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-[#2B4DFF] text-xs md:text-sm font-medium">
                          {blog.category}
                        </span>
                        <span className="text-gray-400">•</span>
                        <span className="text-gray-500 text-xs md:text-sm">{blog.readTime}</span>
                      </div>
                      <h4 className="text-[#0A165E] text-lg md:text-xl font-bold mb-2 line-clamp-2 group-hover:text-[#2B4DFF] transition-colors">
                        {blog.title}
                      </h4>
                      <p className="text-gray-600 text-sm md:text-base line-clamp-3 mb-4">
                        {blog.excerpt}
                      </p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="text-gray-500 text-xs md:text-sm">{blog.author}</span>
                          <span className="text-gray-400">•</span>
                          <span className="text-gray-500 text-xs md:text-sm">
                            {new Date(blog.date).toLocaleDateString("en-US", {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                            })}
                          </span>
                        </div>
                        <span className="text-[#2B4DFF] text-sm font-medium group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                          Read More
                          <svg
                            className="w-4 h-4"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M9 5l7 7-7 7"
                            />
                          </svg>
                        </span>
                      </div>
                    </div>
                  </Link>
                </motion.article>
              ))}
            </div>
          </div>
        )}

        {/* All Blogs Grid */}
        <div>
          <h3 className="text-[#0A165E] text-xl md:text-2xl font-bold mb-6 md:mb-8">
            All Solutions
          </h3>
          {filteredBlogs.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {filteredBlogs.map((blog, index) => (
                <motion.article
                  key={blog.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden group"
                >
                  <Link href={`/ready-solutions/${blog.slug}`}>
                    <div className="relative w-full h-48 md:h-56 overflow-hidden">
                      <Image
                        src={blog.image}
                        alt={blog.title}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-300"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                    </div>
                    <div className="p-5 md:p-6">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-[#2B4DFF] text-xs md:text-sm font-medium">
                          {blog.category}
                        </span>
                        <span className="text-gray-400">•</span>
                        <span className="text-gray-500 text-xs md:text-sm">{blog.readTime}</span>
                      </div>
                      <h4 className="text-[#0A165E] text-lg md:text-xl font-bold mb-2 line-clamp-2 group-hover:text-[#2B4DFF] transition-colors">
                        {blog.title}
                      </h4>
                      <p className="text-gray-600 text-sm md:text-base line-clamp-3 mb-4">
                        {blog.excerpt}
                      </p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="text-gray-500 text-xs md:text-sm">{blog.author}</span>
                          <span className="text-gray-400">•</span>
                          <span className="text-gray-500 text-xs md:text-sm">
                            {new Date(blog.date).toLocaleDateString("en-US", {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                            })}
                          </span>
                        </div>
                        <span className="text-[#2B4DFF] text-sm font-medium group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                          Read More
                          <svg
                            className="w-4 h-4"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M9 5l7 7-7 7"
                            />
                          </svg>
                        </span>
                      </div>
                    </div>
                  </Link>
                </motion.article>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 md:py-16">
              <p className="text-gray-500 text-lg md:text-xl">
                No solutions found matching your criteria.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

