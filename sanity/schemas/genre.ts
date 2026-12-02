export const genreSchema = {
  name: "genre",
  title: "Music Genre",
  type: "document",
  fields: [
    { name: "name", title: "Genre Name", type: "string" },
    { name: "slug", title: "Slug", type: "slug", options: { source: "name" } },
    { name: "headlineLabel", title: "Headline Label", type: "string" },
    { name: "cultureSummary", title: "Culture Summary", type: "text" },
    { name: "apparelFocus", title: "Apparel Focus", type: "text" },
    { name: "keralaContext", title: "Kerala Context", type: "text" },
    { name: "silhouettes", title: "Recommended Silhouettes", type: "array", of: [{ type: "string" }] },
    { name: "imageUrl", title: "Image Path or URL", type: "string" },
    { name: "imageAlt", title: "Image Alt Text", type: "string" },
  ],
};
