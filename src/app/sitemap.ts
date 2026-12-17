import { MetadataRoute } from "next";
import { prisma } from "@/lib/prisma";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

  // Static pages
  const staticPages = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 1,
    },
    {
      url: `${baseUrl}/portfolio`,
      lastModified: new Date(),
      changeFrequency: "daily" as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/services`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/shop`,
      lastModified: new Date(),
      changeFrequency: "daily" as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: new Date(),
      changeFrequency: "daily" as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    },
    {
      url: `${baseUrl}/faq`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.6,
    },
    {
      url: `${baseUrl}/book`,
      lastModified: new Date(),
      changeFrequency: "daily" as const,
      priority: 0.9,
    },
  ];

  // Try to fetch dynamic pages, but gracefully fall back to static if database is not available
  try {
    // Dynamic portfolio items
    let portfolioUrls: MetadataRoute.Sitemap = [];
    try {
      const portfolioItems = await prisma.portfolioItem.findMany({
        where: { status: "PUBLISHED" },
        select: { slug: true, updatedAt: true },
      });

      portfolioUrls = portfolioItems.map((item) => ({
        url: `${baseUrl}/portfolio/${item.slug}`,
        lastModified: item.updatedAt,
        changeFrequency: "monthly" as const,
        priority: 0.8,
      }));
    } catch (e) {
      // PortfolioItem table might not exist yet
      console.warn("Could not fetch portfolio items for sitemap:", e);
    }

    // Dynamic blog posts
    let blogUrls: MetadataRoute.Sitemap = [];
    try {
      const blogPosts = await prisma.blogPost.findMany({
        where: { status: "PUBLISHED" },
        select: { slug: true, updatedAt: true },
      });

      blogUrls = blogPosts.map((post) => ({
        url: `${baseUrl}/blog/${post.slug}`,
        lastModified: post.updatedAt,
        changeFrequency: "monthly" as const,
        priority: 0.7,
      }));
    } catch (e) {
      console.warn("Could not fetch blog posts for sitemap:", e);
    }

    // Dynamic shop products
    let productUrls: MetadataRoute.Sitemap = [];
    try {
      const products = await prisma.product.findMany({
        where: { isActive: true },
        select: { slug: true, updatedAt: true },
      });

      productUrls = products.map((product) => ({
        url: `${baseUrl}/shop/p/${product.slug}`,
        lastModified: product.updatedAt,
        changeFrequency: "weekly" as const,
        priority: 0.7,
      }));
    } catch (e) {
      console.warn("Could not fetch products for sitemap:", e);
    }

    return [...staticPages, ...portfolioUrls, ...blogUrls, ...productUrls];
  } catch (error) {
    console.error("Failed to generate dynamic sitemap:", error);
    return staticPages;
  }
}