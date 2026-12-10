// The entity's definition, written by the Loopar designer. Loopar runs the
// definition below; what comes before it is types only.
export default defineEntity({
  name: "Pwl Industries",
  module: "pwl",
  enable_history: "0",
  enable_comments: "0",
  doc_structure: [
    {
      node: "efda5c581",
      element: BANNER,
      data: {
        text: "Industries We Support",
        class: "min-h-[50vh] bg-gradient-to-br from-[#0d2b20] via-[#164A36] to-[#2f7a5a]",
        full_height: 0,
      },
      elements: [
        {
          node: "8f429ec8c",
          element: DIV,
          data: {
            class: "flex flex-col justify-center bg-[#164A36]/70 backdrop-blur-md border border-white/15 shadow-xl text-white [&_p]:!text-[#F4F5F1] [&_p]:!text-center [&_p]:!text-lg w-full p-8 md:p-10 rounded-xl max-w-4xl mx-auto text-center my-10 md:my-14",
          },
          elements: [
            {
              node: "b63175057",
              element: DIV,
              data: {
                tag: "div",
                class: "text-[#A8BDA7] uppercase tracking-wider text-sm font-semibold mb-3 text-center",
                text: "INDUSTRIES",
              },
            },
            {
              node: "5fdead457",
              element: HEADING,
              data: {
                text: "Industries We Support",
                class: "mb-4 font-bold !text-white text-center",
                level: "h1",
                size: "display",
              },
            },
            {
              node: "9677c72fa",
              element: PARAGRAPH,
              data: {
                text: "Every industry faces its own staffing pressures and operational demands. Primstone offers flexible staffing and managed workforce solutions that help businesses stay covered, coordinated, and ready to serve.",
                class: "text-base md:text-lg !text-[#F4F5F1]/85 max-w-3xl mx-auto mb-6",
              },
            },
          ],
        },
      ],
    },
    {
      node: "b763abf21",
      element: SECTION,
      data: { label: "Industries", class: "py-16 px-4" },
      elements: [
        {
          node: "ef62048a6",
          element: ROW,
          data: { layout: "[33,33,33]", spacing: 3, class: "max-w-6xl mx-auto mb-6", vertical_alignment: "stretch" },
          elements: [
            {
              node: "ddedabe96",
              element: COL,
              data: { animation: "fade-up", animation_delay: "0" },
              elements: [
                {
                  node: "a165a53df",
                  element: PANEL,
                  data: {
                    bg_color: "none",
                    border_color: "none",
                    hoverable: false,
                    focusable: false,
                    backdrop_blur: false,
                    padding: "none",
                    rounded: "none",
                    label: "Fleet & Automotive Operations panel",
                    class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm",
                  },
                  elements: [
                    { node: "ae181900c", element: ICON, data: { icon: "Car", class: "text-primary mb-3 w-8 h-8" } },
                    {
                      node: "5171f0603",
                      element: HEADING,
                      data: { text: "Fleet & Automotive Operations", class: "text-xl font-bold mb-1", level: "h2", size: "xl" },
                    },
                    {
                      node: "9a253bb72",
                      element: PARAGRAPH,
                      data: {
                        text: "From rental car locations to fleet and automotive operations, Primstone provides staffing and managed teams for vehicle preparation, staging, fleet coordination, and vehicle movement support. We help daily workflows stay on track.",
                        class: "text-muted-foreground mb-0",
                      },
                    },
                  ],
                },
              ],
            },
            {
              node: "f12f0b937",
              element: COL,
              data: { animation: "fade-up", animation_delay: "150" },
              elements: [
                {
                  node: "52d44bbea",
                  element: PANEL,
                  data: {
                    bg_color: "none",
                    border_color: "none",
                    hoverable: false,
                    focusable: false,
                    backdrop_blur: false,
                    padding: "none",
                    rounded: "none",
                    label: "Transportation & Logistics panel",
                    class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm",
                  },
                  elements: [
                    { node: "2b5f4f3a2", element: ICON, data: { icon: "Truck", class: "text-primary mb-3 w-8 h-8" } },
                    {
                      node: "2ae7b8f4d",
                      element: HEADING,
                      data: { text: "Transportation & Logistics", class: "text-xl font-bold mb-1", level: "h2", size: "xl" },
                    },
                    {
                      node: "f82ede839",
                      element: PARAGRAPH,
                      data: {
                        text: "Help transportation, logistics, warehousing, and distribution teams respond to shifting demand. Primstone provides personnel and managed workforce support for fulfillment activity, dispatch coordination, and daily workflows.",
                        class: "text-muted-foreground mb-0",
                      },
                    },
                  ],
                },
              ],
            },
            {
              node: "880ae26ab",
              element: COL,
              data: { animation: "fade-up", animation_delay: "300" },
              elements: [
                {
                  node: "6c3cfdc52",
                  element: PANEL,
                  data: {
                    bg_color: "none",
                    border_color: "none",
                    hoverable: false,
                    focusable: false,
                    backdrop_blur: false,
                    padding: "none",
                    rounded: "none",
                    label: "Aviation-Related Operations panel",
                    class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm",
                  },
                  elements: [
                    { node: "ec8ac9520", element: ICON, data: { icon: "Plane", class: "text-primary mb-3 w-8 h-8" } },
                    {
                      node: "854b84ac7",
                      element: HEADING,
                      data: { text: "Aviation-Related Operations", class: "text-xl font-bold mb-1", level: "h2", size: "xl" },
                    },
                    {
                      node: "85ff803cc",
                      element: PARAGRAPH,
                      data: {
                        text: "Support busy aviation-related environments with staffing and managed teams for customer-facing service, ground-side coordination, and operational coverage. Primstone helps teams stay organized while respecting applicable safety, site-access, and qualification requirements.",
                        class: "text-muted-foreground mb-0",
                      },
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          node: "ec128d629",
          element: ROW,
          data: { layout: "[33,33,33]", spacing: 3, class: "max-w-6xl mx-auto mb-6", vertical_alignment: "stretch" },
          elements: [
            {
              node: "96afcf10f",
              element: COL,
              data: { animation: "fade-up", animation_delay: "0" },
              elements: [
                {
                  node: "b1a00db4c",
                  element: PANEL,
                  data: {
                    bg_color: "none",
                    border_color: "none",
                    hoverable: false,
                    focusable: false,
                    backdrop_blur: false,
                    padding: "none",
                    rounded: "none",
                    label: "Hospitality & Customer Service panel",
                    class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm",
                  },
                  elements: [
                    {
                      node: "fe5031fff",
                      element: ICON,
                      data: { icon: "ConciergeBell", class: "text-primary mb-3 w-8 h-8" },
                    },
                    {
                      node: "d90ce9d08",
                      element: HEADING,
                      data: { text: "Hospitality & Customer Service", class: "text-xl font-bold mb-1", level: "h2", size: "xl" },
                    },
                    {
                      node: "0508ab84f",
                      element: PARAGRAPH,
                      data: {
                        text: "Deliver consistent guest and customer experiences with flexible staffing and managed team support. From front-line service and administrative assistance to coverage during busy periods, Primstone helps hospitality and service teams stay responsive and organized.",
                        class: "text-muted-foreground mb-0",
                      },
                    },
                  ],
                },
              ],
            },
            {
              node: "0e367d0a7",
              element: COL,
              data: { animation: "fade-up", animation_delay: "150" },
              elements: [
                {
                  node: "7ff3491c8",
                  element: PANEL,
                  data: {
                    bg_color: "none",
                    border_color: "none",
                    hoverable: false,
                    focusable: false,
                    backdrop_blur: false,
                    padding: "none",
                    rounded: "none",
                    label: "Retail Operations panel",
                    class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm",
                  },
                  elements: [
                    { node: "670a5a9d1", element: ICON, data: { icon: "Store", class: "text-primary mb-3 w-8 h-8" } },
                    {
                      node: "cd8594eb7",
                      element: HEADING,
                      data: { text: "Retail Operations", class: "text-xl font-bold mb-1", level: "h2", size: "xl" },
                    },
                    {
                      node: "2786ce734",
                      element: PARAGRAPH,
                      data: {
                        text: "Keep retail teams ready for busy days and changing demand. Primstone provides flexible staffing and managed teams for customer service, inventory support, daily store operations, and seasonal workforce needs—helping you maintain coverage and serve customers with confidence.",
                        class: "text-muted-foreground mb-0",
                      },
                    },
                  ],
                },
              ],
            },
            {
              node: "c2fbb676d",
              element: COL,
              data: { animation: "fade-up", animation_delay: "300" },
              elements: [
                {
                  node: "0329d760a",
                  element: PANEL,
                  data: {
                    bg_color: "none",
                    border_color: "none",
                    hoverable: false,
                    focusable: false,
                    backdrop_blur: false,
                    padding: "none",
                    rounded: "none",
                    label: "Facilities & Site Services panel",
                    class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm",
                  },
                  elements: [
                    {
                      node: "3cb38265e",
                      element: ICON,
                      data: { icon: "Building2", class: "text-primary mb-3 w-8 h-8" },
                    },
                    {
                      node: "10f86f8b8",
                      element: HEADING,
                      data: { text: "Facilities & Site Services", class: "text-xl font-bold mb-1", level: "h2", size: "xl" },
                    },
                    {
                      node: "75faa7f34",
                      element: PARAGRAPH,
                      data: {
                        text: "Maintain dependable site coverage with staffing and managed teams for daily facility tasks, scheduling, and on-site coordination. Whether you need additional personnel or a supervised team, Primstone helps manage essential work across your locations.",
                        class: "text-muted-foreground mb-0",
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
      node: "23cd89baa",
      element: SECTION,
      data: { label: "FinalCta", class: "py-20 px-4" },
      elements: [
        {
          node: "15943b673",
          element: PANEL,
          data: {
            label: "FinalPanel",
            class: "max-w-5xl mx-auto rounded-2xl shadow-xl text-center p-10 md:p-12 bg-[#164A36] text-white [&_p]:!text-[#F4F5F1] [&_p]:!text-center [&_p]:!text-lg",
            variant: "glass",
            rounded: "none",
            padding: "none",
            bg_color: "none",
            backdrop_blur: false,
            border_color: "none",
            hoverable: false,
            focusable: false,
          },
          elements: [
            {
              node: "2c6c5f055",
              element: HEADING,
              data: {
                text: "Let’s Discuss Your Workforce & Operational Needs",
                class: "mb-4 font-bold !text-white text-center",
                level: "h2",
                size: "display",
              },
            },
            {
              node: "3d17999a5",
              element: PARAGRAPH,
              data: {
                text: "Need more staffing support—or a partner to manage a dedicated operational team?",
                class: "text-lg mb-6 max-w-2xl mx-auto text-primary-foreground/90",
              },
            },
            {
              node: "be5d8d1fd",
              element: PARAGRAPH,
              data: {
                text: "Before accepting an engagement, we review the work involved, the qualifications it calls for, and our operational capacity. That way we can recommend a solution that fits your operation.",
                class: "text-lg mb-6 max-w-2xl mx-auto text-primary-foreground/90",
              },
            },
            {
              node: "c2268c97e",
              element: ROW,
              data: { class: "w-full max-w-md mx-auto mt-2 gap-4 justify-center", layout: "[100]", spacing: 2 },
              elements: [
                {
                  node: "220be91f2",
                  element: COL,
                  data: { class: "text-center" },
                  elements: [
                    {
                      node: "599de8209",
                      element: LINK,
                      data: {
                        label: "Request a Business Consultation",
                        to: "/contact",
                        variant: "secondary",
                        class: "inline-block w-full text-center bg-background text-primary hover:bg-background/90 px-6 py-3 rounded-lg font-semibold",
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
  ],
  __ENTITY__: "Page Builder",
  seo: "{\"title\":\"Industries We Support | Primstone Workforce Logistics\",\"description\":\"Explore staffing and managed workforce solutions for fleet, logistics, aviation-related, hospitality, retail, and facility operations.\"}",
});
