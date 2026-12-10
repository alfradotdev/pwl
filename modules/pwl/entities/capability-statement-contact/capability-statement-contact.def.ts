// The entity's definition, written by the Loopar designer. Loopar runs the
// definition below; what comes before it is types only.
import type CapabilityStatementContact from "./capability-statement-contact.ts";

declare global { interface LooparDocuments { "Capability Statement Contact": CapabilityStatementContact } }

export default defineEntity({
  name: "Capability Statement Contact",
  module: "pwl",
  default_list_view: "List",
  is_single: 0,
  is_static: 0,
  is_virtual: 0,
  include_in_installer: 0,
  is_child: 1,
  is_builder: 0,
  enable_history: 0,
  enable_comments: 0,
  require_login_to_comment: 0,
  search_fields: "full_name",
  title_fields: "full_name",
  naming_series: "",
  resources: [],
  doc_structure: [
    {
      node: "csc_1",
      element: INPUT,
      data: { name: "parent_id", label: "Parent", type: "INTEGER", hidden: 1 },
    },
    {
      node: "csc_2",
      element: INPUT,
      data: { name: "parent_document", label: "Parent document", type: "VARCHAR", hidden: 1 },
    },
    {
      node: "csc_3",
      element: INPUT,
      data: {
        name: "name",
        label: "Name",
        type: "VARCHAR",
        required: 1,
        unique: 1,
        hidden: 1,
        write_policy: "create_only",
      },
    },
    {
      node: "csc_4",
      element: INPUT,
      data: { name: "full_name", label: "Name", required: 1, in_list_view: 1 },
    },
    { node: "csc_5", element: INPUT, data: { name: "title", label: "Title", in_list_view: 1 } },
    {
      node: "csc_6",
      element: INPUT,
      data: { name: "email", label: "Email", format: "email", in_list_view: 1 },
    },
    { node: "csc_7", element: INPUT, data: { name: "phone", label: "Phone", in_list_view: 1 } },
  ],
});
