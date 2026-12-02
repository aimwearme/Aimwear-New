export const faqItemSchema = {
  name: "faqItem",
  title: "FAQ Item",
  type: "document",
  fields: [
    { name: "question", title: "Question", type: "string" },
    { name: "answer", title: "Answer", type: "text" },
    { name: "pageType", title: "Target Page Type", type: "string" },
  ],
};
