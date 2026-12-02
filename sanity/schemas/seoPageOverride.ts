export const seoPageOverrideSchema = {
  name: "seoPageOverride",
  title: "SEO Page Override",
  type: "document",
  fields: [
    { name: "path", title: "Canonical Path (e.g. /hip-hop-merch-in/kerala/ernakulam/kochi)", type: "string" },
    { name: "title", title: "Meta Title (<= 60 chars)", type: "string" },
    { name: "description", title: "Meta Description (<= 155 chars)", type: "text" },
    { name: "h1", title: "Custom H1", type: "string" },
    { name: "intro", title: "Custom Intro Paragraph", type: "text" },
    { name: "noindex", title: "Force Noindex", type: "boolean", initialValue: false },
  ],
};
