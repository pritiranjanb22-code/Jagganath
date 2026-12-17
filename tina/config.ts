import { defineConfig } from "tinacms";

// TinaCMS Configuration for Studio Web App
// This file defines the content collections and fields for visual editing

export default defineConfig({
  branch: process.env.NEXT_PUBLIC_TINA_BRANCH || "main",
  
  clientId: process.env.NEXT_PUBLIC_TINA_CLIENT_ID!,
  token: process.env.TINA_TOKEN!,
  
  build: {
    outputFolder: "admin",
    publicFolder: "public",
  },
  
  media: {
    tina: {
      mediaRoot: "uploads",
      publicFolder: "public",
    },
  },
  
  schema: {
    collections: [
      // Pages Collection
      {
        name: "pages",
        label: "Pages",
        path: "content/pages",
        format: "mdx",
        fields: [
          { type: "string", name: "title", label: "Title", required: true },
          { type: "string", name: "slug", label: "Slug", required: true },
          {
            type: "object",
            name: "seo",
            label: "SEO",
            fields: [
              { type: "string", name: "title", label: "SEO Title" },
              { type: "string", name: "description", label: "SEO Description" },
              { type: "string", name: "ogImage", label: "Open Graph Image" },
            ],
          },
          {
            type: "rich-text",
            name: "blocks",
            label: "Page Blocks",
            templates: [
              {
                name: "hero",
                label: "Hero Section",
                fields: [
                  { type: "string", name: "headline", label: "Headline", required: true },
                  { type: "string", name: "subhead", label: "Subheadline" },
                  { type: "image", name: "backgroundImage", label: "Background Image" },
                  { type: "string", name: "backgroundVideo", label: "Background Video URL" },
                  { type: "object", name: "cta", label: "Primary CTA", fields: [
                    { type: "string", name: "text", label: "Button Text" },
                    { type: "string", name: "href", label: "Link" },
                  ]},
                  { type: "object", name: "secondaryCta", label: "Secondary CTA", fields: [
                    { type: "string", name: "text", label: "Button Text" },
                    { type: "string", name: "href", label: "Link" },
                  ]},
                ],
              },
              {
                name: "gallery",
                label: "Gallery",
                fields: [
                  { type: "string", name: "title", label: "Section Title" },
                  { type: "string", name: "layout", label: "Layout", options: ["masonry", "grid", "carousel", "justified"] },
                  { type: "boolean", name: "showCategories", label: "Show Category Filter" },
                  { type: "reference", name: "portfolioItems", label: "Portfolio Items", collections: ["portfolio"], required: false },
                ],
              },
              {
                name: "testimonials",
                label: "Testimonials",
                fields: [
                  { type: "string", name: "title", label: "Section Title" },
                  { type: "string", name: "layout", label: "Layout", options: ["carousel", "grid", "masonry"] },
                  { type: "reference", name: "testimonials", label: "Testimonials", collections: ["testimonials"], required: false },
                ],
              },
              {
                name: "cta",
                label: "Call to Action",
                fields: [
                  { type: "string", name: "headline", label: "Headline" },
                  { type: "string", name: "description", label: "Description" },
                  { type: "object", name: "primaryButton", label: "Primary Button", fields: [
                    { type: "string", name: "text", label: "Text" },
                    { type: "string", name: "href", label: "Link" },
                  ]},
                  { type: "object", name: "secondaryButton", label: "Secondary Button", fields: [
                    { type: "string", name: "text", label: "Text" },
                    { type: "string", name: "href", label: "Link" },
                  ]},
                  { type: "image", name: "backgroundImage", label: "Background Image" },
                ],
              },
              {
                name: "faq",
                label: "FAQ",
                fields: [
                  { type: "string", name: "title", label: "Section Title" },
                  { type: "string", name: "layout", label: "Layout", options: ["accordion", "list"] },
                  { type: "reference", name: "faqs", label: "FAQs", collections: ["faq"], required: false },
                ],
              },
              {
                name: "team",
                label: "Team Grid",
                fields: [
                  { type: "string", name: "title", label: "Section Title" },
                  { type: "string", name: "layout", label: "Layout", options: ["grid", "list"] },
                  { type: "reference", name: "members", label: "Team Members", collections: ["team"], required: false },
                ],
              },
              {
                name: "pricing",
                label: "Pricing Table",
                fields: [
                  { type: "string", name: "title", label: "Section Title" },
                  { type: "reference", name: "packages", label: "Packages", collections: ["packages"], required: false },
                ],
              },
              {
                name: "richText",
                label: "Rich Text",
                fields: [
                  { type: "rich-text", name: "content", label: "Content" },
                ],
              },
              {
                name: "imageText",
                label: "Image + Text",
                fields: [
                  { type: "image", name: "image", label: "Image" },
                  { type: "string", name: "position", label: "Image Position", options: ["left", "right"] },
                  { type: "rich-text", name: "content", label: "Content" },
                ],
              },
              {
                name: "stats",
                label: "Stats Counter",
                fields: [
                  { type: "string", name: "title", label: "Section Title" },
                  { type: "object", name: "stats", label: "Stats", list: true, fields: [
                    { type: "string", name: "value", label: "Value" },
                    { type: "string", name: "label", label: "Label" },
                    { type: "string", name: "icon", label: "Icon (emoji)" },
                  ]},
                ],
              },
              {
                name: "logoCloud",
                label: "Logo Cloud",
                fields: [
                  { type: "string", name: "title", label: "Section Title" },
                  { type: "image", name: "logos", label: "Logos", list: true },
                ],
              },
            ],
          },
        ],
      },
      
      // Portfolio Collection
      {
        name: "portfolio",
        label: "Portfolio",
        path: "content/portfolio",
        format: "mdx",
        ui: {
          router: ({ document }) => `/portfolio/${document._sys.filename}`,
        },
        fields: [
          { type: "string", name: "title", label: "Title", required: true },
          { type: "string", name: "slug", label: "Slug", required: true },
          { type: "string", name: "category", label: "Category", options: [
            "WEDDING", "PORTRAIT", "COMMERCIAL", "EVENT", "ENGAGEMENT",
            "FAMILY", "MATERNITY", "NEWBORN", "HEADSHOT", "REAL_ESTATE", "PRODUCT", "OTHER"
          ], required: true },
          { type: "reference", name: "photographer", label: "Photographer", collections: ["team"], required: true },
          { type: "image", name: "coverImage", label: "Cover Image", required: true },
          { type: "image", name: "galleryImages", label: "Gallery Images", list: true },
          { type: "rich-text", name: "description", label: "Description" },
          { type: "datetime", name: "date", label: "Shoot Date", required: true },
          { type: "boolean", name: "featured", label: "Featured" },
          { type: "object", name: "seo", label: "SEO", fields: [
            { type: "string", name: "title", label: "SEO Title" },
            { type: "string", name: "description", label: "SEO Description" },
          ]},
        ],
      },
      
      // Blog Collection
      {
        name: "blog",
        label: "Blog Posts",
        path: "content/blog",
        format: "mdx",
        ui: {
          router: ({ document }) => `/blog/${document._sys.filename}`,
        },
        fields: [
          { type: "string", name: "title", label: "Title", required: true },
          { type: "string", name: "slug", label: "Slug", required: true },
          { type: "string", name: "excerpt", label: "Excerpt" },
          { type: "rich-text", name: "content", label: "Content", required: true },
          { type: "image", name: "coverImage", label: "Cover Image" },
          { type: "reference", name: "author", label: "Author", collections: ["team"], required: true },
          { type: "datetime", name: "publishedAt", label: "Published Date" },
          { type: "string", name: "tags", label: "Tags", list: true },
          { type: "string", name: "categories", label: "Categories", list: true },
          { type: "string", name: "status", label: "Status", options: ["DRAFT", "PUBLISHED", "ARCHIVED"] },
          { type: "object", name: "seo", label: "SEO", fields: [
            { type: "string", name: "title", label: "SEO Title" },
            { type: "string", name: "description", label: "SEO Description" },
            { type: "string", name: "keywords", label: "Keywords", list: true },
            { type: "string", name: "ogImage", label: "Open Graph Image" },
          ]},
        ],
      },
      
      // Team Collection
      {
        name: "team",
        label: "Team Members",
        path: "content/team",
        format: "md",
        fields: [
          { type: "string", name: "name", label: "Name", required: true },
          { type: "string", name: "role", label: "Role", required: true },
          { type: "rich-text", name: "bio", label: "Full Bio" },
          { type: "string", name: "shortBio", label: "Short Bio (for cards)" },
          { type: "image", name: "avatar", label: "Avatar", required: true },
          { type: "string", name: "specialties", label: "Specialties", list: true, options: [
            "WEDDING", "PORTRAIT", "COMMERCIAL", "EVENT", "ENGAGEMENT",
            "FAMILY", "MATERNITY", "NEWBORN", "HEADSHOT", "REAL_ESTATE", "PRODUCT"
          ]},
          { type: "number", name: "experienceYears", label: "Years of Experience" },
          { type: "object", name: "socialLinks", label: "Social Links", fields: [
            { type: "string", name: "instagram", label: "Instagram" },
            { type: "string", name: "website", label: "Website" },
            { type: "string", name: "facebook", label: "Facebook" },
            { type: "string", name: "linkedin", label: "LinkedIn" },
            { type: "string", name: "twitter", label: "Twitter" },
          ]},
          { type: "number", name: "order", label: "Display Order" },
        ],
      },
      
      // Pricing/Packages Collection
      {
        name: "packages",
        label: "Packages & Pricing",
        path: "content/packages",
        format: "md",
        fields: [
          { type: "string", name: "sessionType", label: "Session Type", options: [
            "WEDDING", "PORTRAIT", "COMMERCIAL", "EVENT", "ENGAGEMENT",
            "FAMILY", "MATERNITY", "NEWBORN", "HEADSHOT", "REAL_ESTATE", "PRODUCT"
          ], required: true },
          { type: "object", name: "packages", label: "Packages", list: true, fields: [
            { type: "string", name: "name", label: "Name", required: true },
            { type: "number", name: "price", label: "Price", required: true },
            { type: "number", name: "duration", label: "Duration (minutes)", required: true },
            { type: "string", name: "includes", label: "Includes", list: true },
            { type: "string", name: "excludes", label: "Excludes", list: true },
            { type: "boolean", name: "featured", label: "Featured" },
          ]},
          { type: "object", name: "faqs", label: "FAQs", list: true, fields: [
            { type: "string", name: "question", label: "Question" },
            { type: "string", name: "answer", label: "Answer" },
          ]},
        ],
      },
      
      // FAQ Collection
      {
        name: "faq",
        label: "FAQs",
        path: "content/faq",
        format: "md",
        fields: [
          { type: "string", name: "question", label: "Question", required: true },
          { type: "string", name: "answer", label: "Answer", required: true },
          { type: "string", name: "category", label: "Category" },
          { type: "number", name: "order", label: "Display Order" },
        ],
      },
      
      // Testimonials Collection
      {
        name: "testimonials",
        label: "Testimonials",
        path: "content/testimonials",
        format: "md",
        fields: [
          { type: "string", name: "clientName", label: "Client Name", required: true },
          { type: "string", name: "role", label: "Role/Title" },
          { type: "string", name: "content", label: "Testimonial", required: true },
          { type: "number", name: "rating", label: "Rating (1-5)", required: true },
          { type: "image", name: "image", label: "Client Photo" },
          { type: "string", name: "sessionType", label: "Session Type", options: [
            "WEDDING", "PORTRAIT", "COMMERCIAL", "EVENT", "ENGAGEMENT",
            "FAMILY", "MATERNITY", "NEWBORN", "HEADSHOT", "REAL_ESTATE", "PRODUCT"
          ]},
          { type: "reference", name: "photographer", label: "Photographer", collections: ["team"] },
          { type: "boolean", name: "featured", label: "Featured" },
        ],
      },
    ],
  },
});