export const artistSchema = {
  name: "artist",
  title: "Artist",
  type: "document",
  fields: [
    { name: "name", title: "Artist Name", type: "string" },
    { name: "slug", title: "Slug", type: "slug", options: { source: "name" } },
    { name: "origin", title: "Origin City/State", type: "string" },
    { name: "genre", title: "Genre", type: "string" },
    { name: "bio", title: "Biography", type: "text" },
    { name: "storyHighlights", title: "Story Highlights", type: "array", of: [{ type: "string" }] },
    { name: "dropStatus", title: "Drop Status", type: "string", options: { list: ["Live in Discovers", "Upcoming Capsule"] } },
    { name: "featuredPieces", title: "Featured Pieces", type: "array", of: [{ type: "string" }] },
    { name: "imageUrl", title: "Portrait Path or URL", type: "string" },
    { name: "imageAlt", title: "Image Alt Text", type: "string" },
  ],
};
