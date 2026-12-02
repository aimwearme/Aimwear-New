export const introVariantSchema = {
  name: "introVariant",
  title: "Intro Variant",
  type: "document",
  fields: [
    { name: "key", title: "Variant Key", type: "string" },
    { name: "template", title: "Template Text (supports {place}, {parentPlace}, {primaryKeyword})", type: "text" },
  ],
};
