// The entity's definition, written by the Loopar designer. Loopar runs the
// definition below; what comes before it is types only.
export default defineEntity({
  name: "Pwl Workforce Readiness",
  module: "pwl",
  enable_history: "0",
  enable_comments: "0",
  doc_structure: [
    {
      node: "29c74fbf7",
      element: BANNER,
      data: {
        text: "Workforce Readiness & Operational Preparation",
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
          node: "dfd86f974",
          element: DIV,
          data: {
            class: "flex flex-col justify-center bg-[#164A36]/70 backdrop-blur-md border border-white/15 shadow-xl text-white [&_p]:!text-[#F4F5F1] [&_p]:!text-center [&_p]:!text-lg w-full p-8 md:p-10 rounded-xl max-w-4xl mx-auto text-center my-10 md:my-14",
          },
          elements: [
            {
              node: "a29e5aae2",
              element: DIV,
              data: {
                tag: "div",
                class: "text-[#A8BDA7] uppercase tracking-wider text-sm font-semibold mb-3 text-center",
                text: "WORKFORCE READINESS",
              },
            },
            {
              node: "cf45b38db",
              element: HEADING,
              data: {
                text: "Workforce Readiness & Operational Preparation",
                class: "mb-4 font-bold !text-white text-center",
                level: "h1",
                size: "display",
              },
            },
            {
              node: "ef1317038",
              element: PARAGRAPH,
              data: {
                text: "Great service starts with a prepared team.",
                class: "text-base md:text-lg !text-[#F4F5F1]/85 max-w-3xl mx-auto mb-6",
              },
            },
          ],
        },
      ],
    },
    {
      node: "842503f07",
      element: SECTION,
      data: { label: "Intro", class: "py-16 px-4" },
      elements: [
        {
          node: "5b3b33f32",
          element: TEXT_BLOCK,
          data: { class: "max-w-3xl mx-auto" },
          elements: [
            {
              node: "a76920aa3",
              element: PARAGRAPH,
              data: {
                text: "Primstone helps personnel understand their assignments, workplace expectations, communication practices, and the importance of professional conduct.",
                class: "text-muted-foreground text-lg mb-4",
              },
            },
            {
              node: "cc0ac4c7c",
              element: PARAGRAPH,
              data: {
                text: "For managed teams, we also prepare supervisors and align day-to-day workflows so teams can start with clarity and stay coordinated.",
                class: "text-muted-foreground text-lg mb-4",
              },
            },
          ],
        },
      ],
    },
    {
      node: "83138f3ae",
      element: SECTION,
      data: { label: "Approach", class: "py-16 px-4 bg-secondary/25" },
      elements: [
        {
          node: "73c2d363a",
          element: TEXT_BLOCK,
          data: { class: "text-center mb-10 max-w-3xl mx-auto [&_*]:!text-center [&_p]:!text-lg" },
          elements: [
            {
              node: "f2f81056a",
              element: HEADING,
              data: { text: "Our Training Approach", class: "mb-4 font-bold", level: "h2", size: "display" },
            },
          ],
        },
        {
          node: "c7808f07f",
          element: ROW,
          data: { layout: "[33,33,33]", spacing: 3, class: "max-w-6xl mx-auto mb-6", vertical_alignment: "stretch" },
          elements: [
            {
              node: "a4c7c715f",
              element: COL,
              data: { animation: "fade-up", animation_delay: "0" },
              elements: [
                {
                  node: "d1c2bb191",
                  element: PANEL,
                  data: {
                    bg_color: "none",
                    border_color: "none",
                    hoverable: false,
                    focusable: false,
                    backdrop_blur: false,
                    padding: "none",
                    rounded: "none",
                    label: "Role & Assignment Preparation panel",
                    class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm",
                  },
                  elements: [
                    {
                      node: "ecefba0a3",
                      element: FEATURE_CARD,
                      data: {
                        icon: "UserCheck",
                        text: "An understanding of assigned responsibilities, job expectations, and the requirements of the work to be performed.",
                        class: "text-left",
                        variant: "plain",
                        align: "start",
                        icon_size: "md",
                        title: "Role & Assignment Preparation",
                      },
                    },
                  ],
                },
              ],
            },
            {
              node: "114d0ebda",
              element: COL,
              data: { animation: "fade-up", animation_delay: "150" },
              elements: [
                {
                  node: "9b41dce45",
                  element: PANEL,
                  data: {
                    bg_color: "none",
                    border_color: "none",
                    hoverable: false,
                    focusable: false,
                    backdrop_blur: false,
                    padding: "none",
                    rounded: "none",
                    label: "Client Procedures & Standards panel",
                    class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm",
                  },
                  elements: [
                    {
                      node: "ebde77882",
                      element: FEATURE_CARD,
                      data: {
                        icon: "BookOpenCheck",
                        text: "Familiarization with relevant client-provided procedures, workplace guidelines, and operational instructions.",
                        class: "text-left",
                        variant: "plain",
                        align: "start",
                        icon_size: "md",
                        title: "Client Procedures & Standards",
                      },
                    },
                  ],
                },
              ],
            },
            {
              node: "7b64be69c",
              element: COL,
              data: { animation: "fade-up", animation_delay: "300" },
              elements: [
                {
                  node: "06fe7ef4e",
                  element: PANEL,
                  data: {
                    bg_color: "none",
                    border_color: "none",
                    hoverable: false,
                    focusable: false,
                    backdrop_blur: false,
                    padding: "none",
                    rounded: "none",
                    label: "Communication & Reporting panel",
                    class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm",
                  },
                  elements: [
                    {
                      node: "3a5534e05",
                      element: FEATURE_CARD,
                      data: {
                        icon: "MessagesSquare",
                        text: "Preparation around designated communication channels, reporting responsibilities, and escalation procedures.",
                        class: "text-left",
                        variant: "plain",
                        align: "start",
                        icon_size: "md",
                        title: "Communication & Reporting",
                      },
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          node: "fbf232d70",
          element: ROW,
          data: { layout: "[33,33,33]", spacing: 3, class: "max-w-6xl mx-auto mb-6", vertical_alignment: "stretch" },
          elements: [
            {
              node: "fcaebe77c",
              element: COL,
              data: { animation: "fade-up", animation_delay: "0" },
              elements: [
                {
                  node: "0307c8d7a",
                  element: PANEL,
                  data: {
                    bg_color: "none",
                    border_color: "none",
                    hoverable: false,
                    focusable: false,
                    backdrop_blur: false,
                    padding: "none",
                    rounded: "none",
                    label: "Safety & Operational Awareness panel",
                    class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm",
                  },
                  elements: [
                    {
                      node: "2b774514b",
                      element: FEATURE_CARD,
                      data: {
                        icon: "HardHat",
                        text: "Incorporation of relevant safety expectations and operational considerations associated with the assignment.",
                        class: "text-left",
                        variant: "plain",
                        align: "start",
                        icon_size: "md",
                        title: "Safety & Operational Awareness",
                      },
                    },
                  ],
                },
              ],
            },
            {
              node: "c2e420822",
              element: COL,
              data: { animation: "fade-up", animation_delay: "150" },
              elements: [
                {
                  node: "3af7fd53f",
                  element: PANEL,
                  data: {
                    bg_color: "none",
                    border_color: "none",
                    hoverable: false,
                    focusable: false,
                    backdrop_blur: false,
                    padding: "none",
                    rounded: "none",
                    label: "Professional Conduct panel",
                    class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm",
                  },
                  elements: [
                    {
                      node: "8d5dfb335",
                      element: FEATURE_CARD,
                      data: {
                        icon: "Briefcase",
                        text: "An emphasis on workplace professionalism, accountability, communication, and appropriate client interaction.",
                        class: "text-left",
                        variant: "plain",
                        align: "start",
                        icon_size: "md",
                        title: "Professional Conduct",
                      },
                    },
                  ],
                },
              ],
            },
            {
              node: "e31150a0b",
              element: COL,
              data: { animation: "fade-up", animation_delay: "300" },
              elements: [
                {
                  node: "2e146a8b5",
                  element: PANEL,
                  data: {
                    bg_color: "none",
                    border_color: "none",
                    hoverable: false,
                    focusable: false,
                    backdrop_blur: false,
                    padding: "none",
                    rounded: "none",
                    label: "Ongoing Adaptation panel",
                    class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm",
                  },
                  elements: [
                    {
                      node: "2cc4a647d",
                      element: FEATURE_CARD,
                      data: {
                        icon: "RefreshCw",
                        text: "Training content may be adjusted as assignment requirements, client procedures, and operating conditions evolve.",
                        class: "text-left",
                        variant: "plain",
                        align: "start",
                        icon_size: "md",
                        title: "Ongoing Adaptation",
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
      node: "a8b328917",
      element: SECTION,
      data: { label: "ManagedTeams", class: "py-16 px-4" },
      elements: [
        {
          node: "93ad69172",
          element: TEXT_BLOCK,
          data: { class: "max-w-3xl mx-auto" },
          elements: [
            {
              node: "0c50bad68",
              element: DIV,
              data: {
                tag: "div",
                class: "text-primary uppercase tracking-wider text-sm font-semibold mb-2",
                text: "MANAGED TEAMS",
              },
            },
            {
              node: "22c55f45f",
              element: HEADING,
              data: {
                text: "Preparing for Managed Operational Delivery",
                class: "mb-4 font-bold",
                level: "h2",
                size: "display",
              },
            },
            {
              node: "e2993be3d",
              element: PARAGRAPH,
              data: {
                text: "For Primstone-managed teams, we focus on clear roles, supervisor readiness, daily workflows, communication, and performance follow-up—so everyone understands how the work gets done.",
                class: "text-muted-foreground text-lg mb-4",
              },
            },
          ],
        },
      ],
    },
    {
      node: "576dac69e",
      element: SECTION,
      data: { label: "ServiceArea", class: "py-16 px-4 bg-secondary/25" },
      elements: [
        {
          node: "c75e15974",
          element: ROW,
          data: { layout: "[55,45]", spacing: 4, class: "max-w-6xl mx-auto items-center" },
          elements: [
            {
              node: "1f1cc144e",
              element: COL,
              data: {},
              elements: [
                {
                  node: "a14fba0fe",
                  element: TEXT_BLOCK,
                  data: {},
                  elements: [
                    {
                      node: "937546ec7",
                      element: HEADING,
                      data: { text: "Service Area", class: "mb-4 font-bold", level: "h2", size: "display" },
                    },
                    {
                      node: "b54753a2b",
                      element: PARAGRAPH,
                      data: {
                        text: "Primstone focuses on Atlanta and surrounding areas, with service opportunities throughout Georgia depending on client requirements, workforce availability, and operational capacity.",
                        class: "text-muted-foreground text-lg mb-4",
                      },
                    },
                  ],
                },
              ],
            },
            {
              node: "84abf869c",
              element: COL,
              data: {},
              elements: [
                {
                  node: "3f8f7a609",
                  element: PANEL,
                  data: {
                    bg_color: "none",
                    border_color: "none",
                    hoverable: false,
                    focusable: false,
                    backdrop_blur: false,
                    padding: "none",
                    rounded: "none",
                    label: "Atlanta, Georgia panel",
                    class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm",
                  },
                  elements: [
                    {
                      node: "60416a070",
                      element: FEATURE_CARD,
                      data: {
                        icon: "MapPin",
                        text: "100 Hartsfield Centre Parkway, Suite 500, Atlanta, GA 30354",
                        class: "text-left",
                        variant: "plain",
                        align: "start",
                        icon_size: "md",
                        title: "Atlanta, Georgia",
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
      node: "709591881",
      element: SECTION,
      data: { label: "Discuss", class: "py-16 px-4" },
      elements: [
        {
          node: "21d75d248",
          element: TEXT_BLOCK,
          data: { class: "text-center mb-10 max-w-3xl mx-auto [&_*]:!text-center [&_p]:!text-lg" },
          elements: [
            {
              node: "372736611",
              element: PARAGRAPH,
              data: {
                text: "Let’s talk about the roles, procedures, and preparation that matter to your operation.",
                class: "text-muted-foreground text-lg mb-4",
              },
            },
          ],
        },
        {
          node: "5a1df28c4",
          element: ROW,
          data: { class: "w-full max-w-sm mx-auto gap-4 justify-center", layout: "[100]", spacing: 2 },
          elements: [
            {
              node: "2385b0b1f",
              element: COL,
              data: { class: "text-center" },
              elements: [
                {
                  node: "5638b12bd",
                  element: LINK,
                  data: {
                    label: "Request a Business Consultation",
                    to: "/contact",
                    variant: "primary",
                    class: "inline-block w-full text-center bg-primary text-primary-foreground hover:bg-primary/90 px-6 py-3 rounded-lg font-semibold",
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
  seo: "{\"title\":\"Workforce Readiness & Team Preparation | Primstone\",\"description\":\"See how Primstone approaches workforce preparation, communication, professional conduct, and readiness for staffing and managed team assignments.\"}",
});
