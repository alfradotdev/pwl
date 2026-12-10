// The entity's definition, written by the Loopar designer. Loopar runs the
// definition below; what comes before it is types only.
import type CapabilityStatement from "./capability-statement.ts";

declare global { interface LooparDocuments { "Capability Statement": CapabilityStatement } }

export default defineEntity({
  name: "Capability Statement",
  module: "pwl",
  default_list_view: "List",
  data_kind: "",
  is_single: 0,
  is_static: 0,
  is_virtual: 0,
  read_only: 0,
  include_in_installer: 1,
  installer_insert_only: 0,
  is_child: 0,
  is_builder: 0,
  enable_history: 1,
  is_submittable: 0,
  enable_comments: 0,
  require_login_to_comment: 0,
  doc_structure: [
    {
      node: "cst_1",
      element: ROW,
      data: { layout: "[33,33,33]" },
      elements: [
        {
          node: "cst_2",
          element: COL,
          data: {},
          elements: [
            {
              node: "cst_3",
              element: INPUT,
              data: {
                name: "name",
                label: "Name",
                type: "VARCHAR",
                required: 1,
                unique: 1,
                in_list_view: 1,
                write_policy: "create_only",
                set_only_time: 1,
              },
            },
          ],
        },
        {
          node: "cst_4",
          element: COL,
          data: {},
          elements: [
            {
              node: "cst_5",
              element: CONNECTION,
              data: {
                name: "app",
                label: "Website",
                options: "App",
                in_list_view: 1,
                description: "The website whose capability statement page shows this record.",
              },
            },
          ],
        },
        {
          node: "cst_6",
          element: COL,
          data: {},
          elements: [
            {
              node: "cst_7",
              element: SWITCH,
              data: { name: "published", label: "Published", default_value: 1, in_list_view: 1, default: 1 },
            },
          ],
        },
      ],
    },
    {
      node: "cst_8",
      element: PANEL,
      data: {
        label: "Header",
        title: "Header",
        variant: "solid",
        rounded: "lg",
        padding: "lg",
        bg_color: "card",
        bg_opacity: "100",
        border_color: "border",
        border_opacity: "100",
        border_width: "1",
        glow_color: "none",
        backdrop_blur: false,
        hoverable: false,
        focusable: false,
      },
      elements: [
        { node: "cst_9", element: INPUT, data: { name: "headline", label: "Headline", required: 1 } },
        {
          node: "cst_10",
          element: ROW,
          data: { layout: "[50,50]" },
          elements: [
            {
              node: "cst_11",
              element: COL,
              data: {},
              elements: [
                { node: "cst_12", element: INPUT, data: { name: "subhead", label: "Subheading" } },
              ],
            },
            {
              node: "cst_13",
              element: COL,
              data: {},
              elements: [
                {
                  node: "cst_14",
                  element: INPUT,
                  data: { name: "ownership", label: "Ownership line", description: "e.g. Woman-Owned • Minority-Owned" },
                },
              ],
            },
          ],
        },
        { node: "cst_15", element: TEXTAREA, data: { name: "overview", label: "Overview" } },
      ],
    },
    {
      node: "cst_16",
      element: PANEL,
      data: {
        label: "Service models",
        title: "Service models",
        variant: "solid",
        rounded: "lg",
        padding: "lg",
        bg_color: "card",
        bg_opacity: "100",
        border_color: "border",
        border_opacity: "100",
        border_width: "1",
        glow_color: "none",
        backdrop_blur: false,
        hoverable: false,
        focusable: false,
      },
      elements: [
        {
          node: "cst_17",
          element: FORM_TABLE,
          data: { name: "models", label: "Models", options: "Capability Statement Model" },
        },
      ],
    },
    {
      node: "cst_18",
      element: PANEL,
      data: {
        label: "Visibility",
        title: "Visibility",
        variant: "solid",
        rounded: "lg",
        padding: "lg",
        bg_color: "card",
        bg_opacity: "100",
        border_color: "border",
        border_opacity: "100",
        border_width: "1",
        glow_color: "none",
        backdrop_blur: false,
        hoverable: false,
        focusable: false,
      },
      elements: [
        { node: "cst_19", element: INPUT, data: { name: "visibility_title", label: "Title" } },
        { node: "cst_20", element: TEXTAREA, data: { name: "visibility_text", label: "Text" } },
        { node: "cst_21", element: INPUT, data: { name: "visibility_closing", label: "Closing line" } },
      ],
    },
    {
      node: "cst_22",
      element: PANEL,
      data: {
        label: "Strengths",
        title: "Strengths",
        variant: "solid",
        rounded: "lg",
        padding: "lg",
        bg_color: "card",
        bg_opacity: "100",
        border_color: "border",
        border_opacity: "100",
        border_width: "1",
        glow_color: "none",
        backdrop_blur: false,
        hoverable: false,
        focusable: false,
      },
      elements: [
        {
          node: "cst_23",
          element: ROW,
          data: { layout: "[50,50]" },
          elements: [
            {
              node: "cst_24",
              element: COL,
              data: {},
              elements: [
                {
                  node: "cst_25",
                  element: TEXTAREA,
                  data: { name: "differentiators", label: "Competitive differentiators", description: "One per line." },
                },
              ],
            },
            {
              node: "cst_26",
              element: COL,
              data: {},
              elements: [
                {
                  node: "cst_27",
                  element: TEXTAREA,
                  data: { name: "industries", label: "Industries we support", description: "One per line." },
                },
              ],
            },
          ],
        },
        {
          node: "cst_28",
          element: TEXTAREA,
          data: { name: "approach", label: "Operating approach", description: "One step per line, in order." },
        },
        {
          node: "cst_29",
          element: ROW,
          data: { layout: "[50,50]" },
          elements: [
            {
              node: "cst_30",
              element: COL,
              data: {},
              elements: [
                {
                  node: "cst_31",
                  element: INPUT,
                  data: { name: "naics_primary", label: "Primary NAICS", description: "Code – description." },
                },
              ],
            },
            {
              node: "cst_32",
              element: COL,
              data: {},
              elements: [
                {
                  node: "cst_33",
                  element: TEXTAREA,
                  data: {
                    name: "naics_additional",
                    label: "Additional NAICS",
                    description: "One per line: code – description.",
                  },
                },
              ],
            },
          ],
        },
        {
          node: "cst_34",
          element: INPUT,
          data: {
            name: "certifications_note",
            label: "Certifications note",
            description: "Optional line under the NAICS codes. Leave empty to hide it.",
          },
        },
      ],
    },
    {
      node: "cst_37",
      element: PANEL,
      data: {
        label: "Business Registration & Diversity",
        title: "Business Registration & Diversity",
        variant: "solid",
        rounded: "lg",
        padding: "lg",
        bg_color: "card",
        bg_opacity: "100",
        border_color: "border",
        border_opacity: "100",
        border_width: "1",
        glow_color: "none",
        backdrop_blur: false,
        hoverable: false,
        focusable: false,
      },
      elements: [
        {
          node: "cst_38",
          element: ROW,
          data: { layout: "[50,50]" },
          elements: [
            {
              node: "cst_39",
              element: COL,
              data: {},
              elements: [
                {
                  node: "cst_40",
                  element: INPUT,
                  data: { name: "sam_status", label: "SAM.gov registration", description: "e.g. Active – All Awards" },
                },
              ],
            },
            {
              node: "cst_41",
              element: COL,
              data: {},
              elements: [
                { node: "cst_42", element: INPUT, data: { name: "uei", label: "UEI" } },
              ],
            },
          ],
        },
        {
          node: "cst_43",
          element: ROW,
          data: { layout: "[50,50]" },
          elements: [
            {
              node: "cst_44",
              element: COL,
              data: {},
              elements: [
                { node: "cst_45", element: INPUT, data: { name: "cage_code", label: "CAGE code" } },
              ],
            },
            {
              node: "cst_46",
              element: COL,
              data: {},
              elements: [
                { node: "cst_47", element: INPUT, data: { name: "duns", label: "D-U-N-S number" } },
              ],
            },
          ],
        },
        {
          node: "cst_48",
          element: INPUT,
          data: {
            name: "certifications_pending",
            label: "Certifications pending",
            description: "e.g. WBE, MBE, WOSB and SBE",
          },
        },
      ],
    },
    {
      node: "cst_35",
      element: PANEL,
      data: {
        label: "Contacts",
        title: "Contacts",
        variant: "solid",
        rounded: "lg",
        padding: "lg",
        bg_color: "card",
        bg_opacity: "100",
        border_color: "border",
        border_opacity: "100",
        border_width: "1",
        glow_color: "none",
        backdrop_blur: false,
        hoverable: false,
        focusable: false,
      },
      elements: [
        {
          node: "cst_36",
          element: FORM_TABLE,
          data: { name: "contacts", label: "Contacts", options: "Capability Statement Contact" },
        },
      ],
    },
  ],
  search_fields: "name,headline",
  title_fields: "name",
  naming_series: "",
  resources: [],
  __version__: 1,
  __ENTITY__: "Entity",
});
