export const locationSchema = {
  name: "location",
  title: "SEO Location",
  type: "document",
  fields: [
    { name: "name", title: "Name", type: "string" },
    { name: "slug", title: "Slug", type: "slug", options: { source: "name" } },
    {
      name: "level",
      title: "Hierarchy Level",
      type: "string",
      options: { list: ["state", "district", "town"] },
    },
    { name: "stateSlug", title: "State Slug", type: "string" },
    { name: "districtSlug", title: "District Slug", type: "string" },
    { name: "regionNote", title: "Local Scene / Cultural Note", type: "text" },
    { name: "batch", title: "Rollout Batch", type: "number", initialValue: 1 },
  ],
};
