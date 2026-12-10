// The entity's definition, written by the Loopar designer. Loopar runs the
// definition below; what comes before it is types only.
export default defineEntity({
  name: "Pwl Legal",
  module: "pwl",
  enable_history: "0",
  enable_comments: "0",
  doc_structure: [
    {
      node: "lgl1cview",
      element: COLLECTION_VIEW,
      data: { label: "Legal notice", options: "Legal Notice" },
    },
  ],
  __ENTITY__: "Page Builder",
});
