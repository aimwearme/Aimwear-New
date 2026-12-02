export const guideSchema = {
  name: "guide",
  title: "Editorial Guide",
  type: "document",
  fields: [
    { name: "title", title: "Title", type: "string" },
    { name: "slug", title: "Slug", type: "slug", options: { source: "title" } },
    { name: "metaTitle", title: "Meta Title (<= 60 chars)", type: "string" },
    { name: "metaDescription", title: "Meta Description (<= 155 chars)", type: "text" },
    { name: "category", title: "Category", type: "string" },
    { name: "readTime", title: "Read Time", type: "string" },
    { name: "intro", title: "Intro", type: "text" },
    {
      name: "sections",
      title: "Article Sections",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "heading", title: "Heading", type: "string" },
            { name: "body", title: "Body", type: "text" },
          ],
        },
      ],
    },
    { name: "imageUrl", title: "Cover Image Path or URL", type: "string" },
    { name: "imageAlt", title: "Image Alt Text", type: "string" },
  ],
};
