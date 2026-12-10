// The entity's definition, written by the Loopar designer. Loopar runs the
// definition below; what comes before it is types only.
import type CapabilityStatementModel from "./capability-statement-model.ts";

declare global { interface LooparDocuments { "Capability Statement Model": CapabilityStatementModel } }

export default defineEntity({
  name: "Capability Statement Model",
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
  search_fields: "title",
  title_fields: "title",
  naming_series: "",
  resources: [],
  doc_structure: [
    {
      node: "csm_1",
      element: INPUT,
      data: { name: "parent_id", label: "Parent", type: "INTEGER", hidden: 1 },
    },
    {
      node: "csm_2",
      element: INPUT,
      data: { name: "parent_document", label: "Parent document", type: "VARCHAR", hidden: 1 },
    },
    {
      node: "csm_3",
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
      node: "csm_4",
      element: INPUT,
      data: { name: "title", label: "Model", required: 1, in_list_view: 1 },
    },
    {
      node: "csm_5",
      element: TEXTAREA,
      data: { name: "description", label: "Description", in_list_view: 1 },
    },
    {
      node: "csm_6",
      element: CONNECTION,
      data: {
        name: "service",
        label: "Service",
        options: "Service",
        in_list_view: 1,
        description: "The service page of this model. A linked service is not repeated among the core capabilities.",
      },
    },
  ],
});
