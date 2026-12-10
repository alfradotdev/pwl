// The entity's definition, written by the Loopar designer. Loopar runs the
// definition below; what comes before it is types only.
export default defineEntity({
  name: "Pwl Services",
  module: "pwl",
  enable_history: "0",
  enable_comments: "0",
  doc_structure: [
    {
      node: "b970f337a",
      element: BANNER,
      data: {
        text: "Workforce & Managed Operational Solutions",
        class: "bg-black/20 min-h-[50vh]",
        background_image: [
          {
            name: "warehouse.jpg",
            type: "image",
            src: "https://images.unsplash.com/photo-1586528116022-aeda1613c63d?auto=format&fit=crop&w=1600&q=80",
          },
        ],
        background_color: "{\"r\":0,\"g\":0,\"b\":0,\"a\":0.45}",
        background_blend_mode: "Multiply",
        full_height: 0,
      },
      elements: [
        {
          node: "5220c99f5",
          element: DIV,
          data: {
            class: "flex flex-col justify-center bg-[#164A36]/70 backdrop-blur-md border border-white/15 shadow-xl text-white [&_p]:!text-[#F4F5F1] [&_p]:!text-center [&_p]:!text-lg w-full p-8 md:p-10 rounded-xl max-w-4xl mx-auto text-center my-10 md:my-14",
          },
          elements: [
            {
              node: "7b5ce28a0",
              element: DIV,
              data: {
                tag: "div",
                class: "text-[#A8BDA7] uppercase tracking-wider text-sm font-semibold mb-3 text-center",
                text: "SOLUTIONS",
              },
            },
            {
              node: "dbe01b5aa",
              element: HEADING,
              data: {
                text: "Workforce & Managed Operational Solutions",
                class: "mb-4 font-bold !text-white text-center",
                level: "h1",
                size: "display",
              },
            },
            {
              node: "2839c5407",
              element: DIV,
              data: {
                tag: "div",
                class: "text-xl md:text-2xl font-medium !text-[#F4F5F1] max-w-3xl mx-auto mb-4 text-center",
                text: "Your business needs the right people—and the right support to keep operations moving.",
              },
            },
            {
              node: "750cec15f",
              element: PARAGRAPH,
              data: {
                text: "Whether you need additional staff or a dedicated team managed by Primstone, we help keep your business staffed, organized, and moving. Choose flexible personnel for your existing team or a managed solution with scheduling, on-site supervision, and clear performance visibility.",
                class: "text-base md:text-lg !text-[#F4F5F1]/85 max-w-3xl mx-auto mb-6",
              },
            },
          ],
        },
      ],
    },
    {
      node: "6cf6e70bf",
      element: SECTION,
      data: { label: "Models", class: "py-16 px-4" },
      elements: [
        {
          node: "e79b0ee18",
          element: TEXT_BLOCK,
          data: { class: "text-center mb-10 max-w-3xl mx-auto [&_*]:!text-center [&_p]:!text-lg" },
          elements: [
            {
              node: "2c761b7ae",
              element: DIV,
              data: {
                tag: "div",
                class: "text-primary uppercase tracking-wider text-sm font-semibold mb-2",
                text: "OUR SERVICE MODELS",
              },
            },
            {
              node: "3d755ff93",
              element: HEADING,
              data: {
                text: "Two Flexible Ways to Work With Primstone",
                class: "mb-4 font-bold",
                level: "h2",
                size: "display",
              },
            },
          ],
        },
        {
          node: "ef788bfbf",
          element: ROW,
          data: { layout: "[50,50]", spacing: 3, class: "max-w-6xl mx-auto", vertical_alignment: "stretch" },
          elements: [
            {
              node: "b57c2295d",
              element: COL,
              data: { animation: "fade-up", animation_delay: "0" },
              elements: [
                {
                  node: "ce77e6c6e",
                  element: PANEL,
                  data: {
                    bg_color: "none",
                    border_color: "none",
                    hoverable: false,
                    focusable: false,
                    backdrop_blur: false,
                    padding: "none",
                    rounded: "none",
                    label: "Workforce Staffing Solutions",
                    class: "p-8 h-full rounded-xl bg-card border border-border shadow-sm",
                  },
                  elements: [
                    { node: "34c13ef7b", element: ICON, data: { icon: "Users", class: "text-primary mb-3 w-8 h-8" } },
                    {
                      node: "7f7bf139b",
                      element: HEADING,
                      data: { text: "Workforce Staffing Solutions", class: "text-xl font-bold mb-3", level: "h3", size: "xl" },
                    },
                    {
                      node: "c9bd8f39e",
                      element: PARAGRAPH,
                      data: {
                        text: "Need additional people to support your existing team? Primstone provides flexible staffing for daily coverage, peak periods, and changing workloads. You direct the day-to-day work and supervise the assigned personnel.",
                        class: "text-muted-foreground mb-3",
                      },
                    },
                    {
                      node: "1e3bab5eb",
                      element: PARAGRAPH,
                      data: {
                        text: "Get the workforce support you need while keeping control of your operation.",
                        class: "text-muted-foreground mb-3",
                      },
                    },
                  ],
                },
              ],
            },
            {
              node: "8ec87314e",
              element: COL,
              data: { animation: "fade-up", animation_delay: "150" },
              elements: [
                {
                  node: "835ba3c4a",
                  element: PANEL,
                  data: {
                    bg_color: "none",
                    border_color: "none",
                    hoverable: false,
                    focusable: false,
                    backdrop_blur: false,
                    padding: "none",
                    rounded: "none",
                    label: "Managed Workforce & Operational Solutions",
                    class: "p-8 h-full rounded-xl bg-card border border-border shadow-sm",
                  },
                  elements: [
                    {
                      node: "f9b72e48c",
                      element: ICON,
                      data: { icon: "ClipboardCheck", class: "text-primary mb-3 w-8 h-8" },
                    },
                    {
                      node: "aaa6a5660",
                      element: HEADING,
                      data: {
                        text: "Managed Workforce & Operational Solutions",
                        class: "text-xl font-bold mb-3",
                        level: "h3",
                        size: "xl",
                      },
                    },
                    {
                      node: "761529b58",
                      element: PARAGRAPH,
                      data: {
                        text: "Want to spend less time coordinating a team and more time running your business? Primstone manages dedicated operational teams, bringing together scheduling, on-site supervision, daily coordination, and performance reporting.",
                        class: "text-muted-foreground mb-3",
                      },
                    },
                    {
                      node: "f1942c610",
                      element: PARAGRAPH,
                      data: {
                        text: "We keep teams organized, address coverage needs, and communicate clearly so you have confidence in the work being done.",
                        class: "text-muted-foreground mb-3",
                      },
                    },
                    {
                      node: "8c9713fc0",
                      element: MARKDOWN,
                      data: {
                        label: "Managed Workforce & Operational Solutions list",
                        value: `* Workforce scheduling and assignment coordination.
* On-site supervision and daily team management.
* Attendance and workforce coverage monitoring.
* Operational workflow coordination.
* Performance monitoring and reporting.
* Client communication and service review.`,
                        class: "[&_li]:text-muted-foreground",
                      },
                    },
                    {
                      node: "98771e1a8",
                      element: PARAGRAPH,
                      data: {
                        text: "For businesses that want Primstone to take the lead in coordinating and supervising daily team operations.",
                        class: "font-medium mb-0 mt-3",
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
      node: "6f6b7c4d3",
      element: SECTION,
      data: { label: "Services", class: "py-16 px-4 bg-secondary/25" },
      elements: [
        {
          node: "657bfbac8",
          element: TEXT_BLOCK,
          data: { class: "text-center mb-10 max-w-3xl mx-auto [&_*]:!text-center [&_p]:!text-lg" },
          elements: [
            {
              node: "6f3925d11",
              element: HEADING,
              data: { text: "Our Service Capabilities", class: "mb-4 font-bold", level: "h2", size: "display" },
            },
          ],
        },
        {
          node: "6c9970887",
          element: COLLECTION,
          data: { options: "Service", detail_layout: "page", columns: "3", page_size: "12", hide_badges: 1 },
        },
      ],
    },
    {
      node: "ac053f899",
      element: SECTION,
      data: { label: "Approach", class: "py-16 px-4" },
      elements: [
        {
          node: "5e1836afb",
          element: TEXT_BLOCK,
          data: { class: "text-center mb-10 max-w-3xl mx-auto [&_*]:!text-center [&_p]:!text-lg" },
          elements: [
            {
              node: "7676c2e02",
              element: DIV,
              data: {
                tag: "div",
                class: "text-primary uppercase tracking-wider text-sm font-semibold mb-2",
                text: "HOW WE WORK",
              },
            },
            {
              node: "378b35a92",
              element: HEADING,
              data: { text: "The Primstone Approach", class: "mb-4 font-bold", level: "h2", size: "display" },
            },
            {
              node: "660fee271",
              element: PARAGRAPH,
              data: {
                text: "A clear path from understanding your needs to preparing teams, managing work, and reviewing results.",
                class: "text-muted-foreground text-lg mb-4",
              },
            },
          ],
        },
        {
          node: "20723e6a9",
          element: STEPS,
          data: {
            items: `Assess & Design | We learn about your business, identify workforce challenges, and recommend a practical service approach.
Mobilize & Prepare | We organize staffing, prepare teams, and coordinate the people and processes needed to get started.
Manage & Execute | We provide staffing support or manage dedicated teams, including supervision and daily coordination when you choose our managed-service model.
Measure & Improve | We stay connected, review performance, address concerns, and look for ways to improve service.`,
            variant: "arrows",
            class: "max-w-6xl mx-auto",
            animation: "fade-up",
          },
        },
      ],
    },
    {
      node: "e12e7a60d",
      element: SECTION,
      data: { label: "Accountability", class: "py-20 px-4" },
      elements: [
        {
          node: "2c7574635",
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
              node: "7b4ce4589",
              element: HEADING,
              data: {
                text: "Clear Roles. Stronger Coordination.",
                class: "mb-4 font-bold !text-white text-center",
                level: "h2",
                size: "display",
              },
            },
            {
              node: "ecd77833e",
              element: PARAGRAPH,
              data: {
                text: "Know who manages the work. With Workforce Staffing Solutions, your team directs daily activities. With Managed Workforce & Operational Solutions, Primstone coordinates and supervises the dedicated team. Either way, we keep communication clear and expectations aligned.",
                class: "text-lg mb-6 max-w-2xl mx-auto text-primary-foreground/90",
              },
            },
            {
              node: "af985e10f",
              element: ROW,
              data: { class: "w-full max-w-md mx-auto mt-2 gap-4 justify-center", layout: "[100]", spacing: 2 },
              elements: [
                {
                  node: "b503f3ec4",
                  element: COL,
                  data: { class: "text-center" },
                  elements: [
                    {
                      node: "234b4e585",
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
    {
      node: "424c4a44a",
      element: SECTION,
      data: { label: "Dashboard", class: "py-16 px-4" },
      elements: [
        {
          node: "d658e402b",
          element: TEXT_BLOCK,
          data: { class: "text-center max-w-3xl mx-auto [&_*]:!text-center [&_p]:!text-lg" },
          elements: [
            {
              node: "dc03ba470",
              element: ICON,
              data: { icon: "ChartColumn", class: "text-primary mx-auto mb-3 w-10 h-10" },
            },
            {
              node: "f9a40da92",
              element: DIV,
              data: {
                tag: "div",
                class: "text-primary uppercase tracking-wider text-sm font-semibold mb-2",
                text: "CLIENT DASHBOARD",
              },
            },
            {
              node: "46a41e835",
              element: HEADING,
              data: {
                text: "Technology-Enabled Workforce Management",
                class: "mb-4 font-bold",
                level: "h2",
                size: "display",
              },
            },
            {
              node: "85ceef649",
              element: PARAGRAPH,
              data: {
                text: "Stay connected to the work that matters. Primstone’s secure client dashboard brings staffing coverage, workforce activity, and relevant key performance indicators into one convenient view.",
                class: "text-muted-foreground text-lg mb-4",
              },
            },
            {
              node: "da00a6973",
              element: PARAGRAPH,
              data: {
                text: "Whether you use our staffing or managed workforce services, you can check progress, follow performance, and make more informed operational decisions.",
                class: "text-muted-foreground text-lg mb-4",
              },
            },
            {
              node: "252b935f9",
              element: DIV,
              data: {
                tag: "div",
                class: "text-xl font-semibold mt-2 mb-3",
                text: "Stay connected to your workforce and operational performance.",
              },
            },
          ],
        },
        {
          node: "a4ec7bf8d",
          element: ROW,
          data: { class: "w-full max-w-xs mx-auto mt-6 gap-4 justify-center", layout: "[100]", spacing: 2 },
          elements: [
            {
              node: "4085b7e23",
              element: COL,
              data: { class: "text-center" },
              elements: [
                {
                  node: "171ebbdec",
                  element: LINK,
                  data: {
                    label: "Client Portal",
                    to: "/portal",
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
  seo: "{\"title\":\"Workforce Staffing & Managed Services | Primstone\",\"description\":\"Add personnel to your existing team or choose a Primstone-managed team with scheduling, supervision, and performance visibility.\"}",
});
