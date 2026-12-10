// The entity's definition, written by the Loopar designer. Loopar runs the
// definition below; what comes before it is types only.
export default defineEntity({
  name: "Pwl Careers",
  module: "pwl",
  enable_history: "0",
  enable_comments: "0",
  doc_structure: [
    {
      node: "95e6bf736",
      element: BANNER,
      data: {
        text: "Opportunities to Contribute. A Workforce Built on Professionalism.",
        class: "bg-black/20 min-h-[50vh]",
        background_image: [
          {
            name: "vest.jpg",
            type: "image",
            src: "https://images.unsplash.com/photo-1622612023350-b15f063eabe6?auto=format&fit=crop&w=1600&q=80",
          },
        ],
        background_color: "{\"r\":0,\"g\":0,\"b\":0,\"a\":0.45}",
        background_blend_mode: "Multiply",
        full_height: 0,
      },
      elements: [
        {
          node: "7638ff280",
          element: DIV,
          data: {
            class: "flex flex-col justify-center bg-[#164A36]/70 backdrop-blur-md border border-white/15 shadow-xl text-white [&_p]:!text-[#F4F5F1] [&_p]:!text-center [&_p]:!text-lg w-full p-8 md:p-10 rounded-xl max-w-4xl mx-auto text-center my-10 md:my-14",
          },
          elements: [
            {
              node: "8732863b4",
              element: DIV,
              data: {
                tag: "div",
                class: "text-[#A8BDA7] uppercase tracking-wider text-sm font-semibold mb-3 text-center",
                text: "CAREERS AT PRIMSTONE",
              },
            },
            {
              node: "7b8b65e66",
              element: HEADING,
              data: {
                text: "Opportunities to Contribute. A Workforce Built on Professionalism.",
                class: "mb-4 font-bold !text-white text-center",
                level: "h1",
                size: "display",
              },
            },
            {
              node: "403f84545",
              element: PARAGRAPH,
              data: {
                text: "At Primstone Workforce Logistics, we recognize that people play an essential role in effective business operations.",
                class: "text-base md:text-lg !text-[#F4F5F1]/85 max-w-3xl mx-auto mb-6",
              },
            },
          ],
        },
      ],
    },
    {
      node: "483e6f30a",
      element: SECTION,
      data: { label: "Intro", class: "py-16 px-4" },
      elements: [
        {
          node: "13f961ec6",
          element: TEXT_BLOCK,
          data: { class: "max-w-3xl mx-auto" },
          elements: [
            {
              node: "c8d266fa4",
              element: PARAGRAPH,
              data: {
                text: "We welcome interest from individuals seeking potential opportunities in workforce services, fleet-related activities, logistics coordination, customer service, administrative functions, and other operational assignments.",
                class: "text-muted-foreground text-lg mb-4",
              },
            },
            {
              node: "9691c2232",
              element: PARAGRAPH,
              data: {
                text: "Our objective is to connect individuals with opportunities that reflect their experience, availability, and applicable assignment requirements.",
                class: "text-muted-foreground text-lg mb-4",
              },
            },
          ],
        },
      ],
    },
    {
      node: "eed315d3e",
      element: SECTION,
      data: { label: "Opportunities", class: "py-16 px-4 bg-secondary/25" },
      elements: [
        {
          node: "d9d5698d4",
          element: TEXT_BLOCK,
          data: { class: "text-center mb-10 max-w-3xl mx-auto [&_*]:!text-center [&_p]:!text-lg" },
          elements: [
            {
              node: "92a523390",
              element: HEADING,
              data: { text: "Open Positions", class: "mb-4 font-bold", level: "h2", size: "display" },
            },
            {
              node: "dff7794a9",
              element: PARAGRAPH,
              data: {
                text: "Current openings at Primstone. Choose the ones that fit you when you apply below.",
                class: "text-muted-foreground text-lg mb-4",
              },
            },
          ],
        },
        {
          node: "opn7k2slt",
          element: SLOT,
          data: { label: "Openings", name: "openings", class: "max-w-5xl mx-auto" },
        },
      ],
    },
    {
      node: "234cb7750",
      element: SECTION,
      data: { label: "Values", class: "py-16 px-4" },
      elements: [
        {
          node: "dfa91ae1b",
          element: TEXT_BLOCK,
          data: { class: "text-center mb-10 max-w-3xl mx-auto [&_*]:!text-center [&_p]:!text-lg" },
          elements: [
            {
              node: "7eee621f7",
              element: HEADING,
              data: { text: "What We Value", class: "mb-4 font-bold", level: "h2", size: "display" },
            },
          ],
        },
        {
          node: "e46e9ee4d",
          element: ROW,
          data: { layout: "[33,33,33]", spacing: 3, class: "max-w-6xl mx-auto mb-6", vertical_alignment: "stretch" },
          elements: [
            {
              node: "6cdb9ea24",
              element: COL,
              data: { animation: "fade-up", animation_delay: "0" },
              elements: [
                {
                  node: "756c541fb",
                  element: PANEL,
                  data: {
                    bg_color: "none",
                    border_color: "none",
                    hoverable: false,
                    focusable: false,
                    backdrop_blur: false,
                    padding: "none",
                    rounded: "none",
                    label: "Professionalism panel",
                    class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm",
                  },
                  elements: [
                    {
                      node: "40823eb99",
                      element: FEATURE_CARD,
                      data: {
                        icon: "Briefcase",
                        text: "A respectful and responsible approach to the workplace.",
                        class: "text-left",
                        variant: "plain",
                        align: "start",
                        icon_size: "md",
                        title: "Professionalism",
                      },
                    },
                  ],
                },
              ],
            },
            {
              node: "274b0a8d2",
              element: COL,
              data: { animation: "fade-up", animation_delay: "150" },
              elements: [
                {
                  node: "ff680374f",
                  element: PANEL,
                  data: {
                    bg_color: "none",
                    border_color: "none",
                    hoverable: false,
                    focusable: false,
                    backdrop_blur: false,
                    padding: "none",
                    rounded: "none",
                    label: "Reliability panel",
                    class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm",
                  },
                  elements: [
                    {
                      node: "777e5e34e",
                      element: FEATURE_CARD,
                      data: {
                        icon: "CalendarCheck",
                        text: "Commitment to assigned responsibilities and schedules.",
                        class: "text-left",
                        variant: "plain",
                        align: "start",
                        icon_size: "md",
                        title: "Reliability",
                      },
                    },
                  ],
                },
              ],
            },
            {
              node: "4b16a1a1c",
              element: COL,
              data: { animation: "fade-up", animation_delay: "300" },
              elements: [
                {
                  node: "bf31df0b4",
                  element: PANEL,
                  data: {
                    bg_color: "none",
                    border_color: "none",
                    hoverable: false,
                    focusable: false,
                    backdrop_blur: false,
                    padding: "none",
                    rounded: "none",
                    label: "Communication panel",
                    class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm",
                  },
                  elements: [
                    {
                      node: "c1b47194b",
                      element: FEATURE_CARD,
                      data: {
                        icon: "MessagesSquare",
                        text: "The ability to communicate clearly and appropriately.",
                        class: "text-left",
                        variant: "plain",
                        align: "start",
                        icon_size: "md",
                        title: "Communication",
                      },
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          node: "6453c923c",
          element: ROW,
          data: { layout: "[50,50]", spacing: 3, class: "max-w-4xl mx-auto mb-6", vertical_alignment: "stretch" },
          elements: [
            {
              node: "c4afe0764",
              element: COL,
              data: { animation: "fade-up", animation_delay: "0" },
              elements: [
                {
                  node: "e58359c9c",
                  element: PANEL,
                  data: {
                    bg_color: "none",
                    border_color: "none",
                    hoverable: false,
                    focusable: false,
                    backdrop_blur: false,
                    padding: "none",
                    rounded: "none",
                    label: "Adaptability panel",
                    class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm",
                  },
                  elements: [
                    {
                      node: "5554a0317",
                      element: FEATURE_CARD,
                      data: {
                        icon: "RefreshCw",
                        text: "A willingness to learn and respond to changing operational requirements.",
                        class: "text-left",
                        variant: "plain",
                        align: "start",
                        icon_size: "md",
                        title: "Adaptability",
                      },
                    },
                  ],
                },
              ],
            },
            {
              node: "e3dc676bd",
              element: COL,
              data: { animation: "fade-up", animation_delay: "150" },
              elements: [
                {
                  node: "72e1aa857",
                  element: PANEL,
                  data: {
                    bg_color: "none",
                    border_color: "none",
                    hoverable: false,
                    focusable: false,
                    backdrop_blur: false,
                    padding: "none",
                    rounded: "none",
                    label: "Teamwork panel",
                    class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm",
                  },
                  elements: [
                    {
                      node: "73060d4cf",
                      element: FEATURE_CARD,
                      data: {
                        icon: "Users",
                        text: "The ability to work collaboratively within an established operation.",
                        class: "text-left",
                        variant: "plain",
                        align: "start",
                        icon_size: "md",
                        title: "Teamwork",
                      },
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
    {
      node: "aeaccecb0",
      element: SECTION,
      data: { label: "Interest", class: "py-16 px-4 bg-secondary/25", id: "apply" },
      elements: [
        {
          node: "cce210b8a",
          element: ROW,
          data: { layout: "[35,65]", spacing: 4, class: "max-w-6xl mx-auto" },
          elements: [
            {
              node: "4322c78d9",
              element: COL,
              data: {},
              elements: [
                {
                  node: "0e38fd0af",
                  element: MARKDOWN,
                  data: {
                    label: "InterestText",
                    value: `## Build Your Career With Primstone

Looking for an opportunity to contribute to the work that keeps businesses moving? Primstone welcomes applicants interested in staffing and operational support roles across a range of industries. Opportunities may include customer service, administration, site support, fleet services, and logistics coordination, depending on available assignments.

Share your skills, interests, and availability below.

*Submitting your interest does not guarantee an assignment or employment offer.*

Read our [Privacy Notice](/legal/privacy-notice) to learn how we handle the information you share.`,
                  },
                },
              ],
            },
            {
              node: "54f95054b",
              element: COL,
              data: {},
              elements: [
                {
                  node: "df5a23e44",
                  element: CONTACT_FORM,
                  data: {
                    entity: "Staffing Applicant",
                    button_text: "Submit Your Interest",
                    success_message: "We appreciate your interest in Primstone Workforce Logistics. Your information has been received.",
                    show_reset_button: 0,
                  },
                },
              ],
            },
          ],
        },
      ],
    },
  ],
  __ENTITY__: "Page Builder",
  seo: "{\"title\":\"Careers & Job Opportunities | Primstone Workforce Logistics\",\"description\":\"Explore workforce and operational service opportunities with Primstone. Share your experience, interests, and availability.\"}",
});
