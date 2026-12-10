// The entity's definition, written by the Loopar designer. Loopar runs the
// definition below; what comes before it is types only.
export default defineEntity({
  name: "Pwl About",
  module: "pwl",
  enable_history: "0",
  enable_comments: "0",
  doc_structure: [
    {
      node: "96a55caa7",
      element: BANNER,
      data: {
        text: "About Primstone Workforce Logistics",
        class: "bg-black/20 min-h-[50vh]",
        background_image: [
          {
            name: "team.jpg",
            type: "image",
            src: "https://images.unsplash.com/photo-1516216628859-9bccecab13ca?auto=format&fit=crop&w=1600&q=80",
          },
        ],
        background_color: "{\"r\":0,\"g\":0,\"b\":0,\"a\":0.45}",
        background_blend_mode: "Multiply",
        full_height: 0,
      },
      elements: [
        {
          node: "952e11b35",
          element: DIV,
          data: {
            class: "flex flex-col justify-center bg-[#164A36]/70 backdrop-blur-md border border-white/15 shadow-xl text-white [&_p]:!text-[#F4F5F1] [&_p]:!text-center [&_p]:!text-lg w-full p-8 md:p-10 rounded-xl max-w-4xl mx-auto text-center my-10 md:my-14",
          },
          elements: [
            {
              node: "d730b99ec",
              element: DIV,
              data: {
                tag: "div",
                class: "text-[#A8BDA7] uppercase tracking-wider text-sm font-semibold mb-3 text-center",
                text: "ABOUT PRIMSTONE",
              },
            },
            {
              node: "ac441f0f2",
              element: HEADING,
              data: {
                text: "About Primstone Workforce Logistics",
                class: "mb-4 font-bold !text-white text-center",
                level: "h1",
                size: "display",
              },
            },
            {
              node: "4d11ff4df",
              element: PARAGRAPH,
              data: {
                text: "Primstone Workforce Logistics LLC is a woman-owned and minority-owned company providing workforce staffing and managed operational solutions across multiple industries.",
                class: "text-base md:text-lg !text-[#F4F5F1]/85 max-w-3xl mx-auto mb-6",
              },
            },
          ],
        },
      ],
    },
    {
      node: "e872c2ad5",
      element: SECTION,
      data: { label: "Intro", class: "py-16 px-4" },
      elements: [
        {
          node: "5ac9b0dcf",
          element: TEXT_BLOCK,
          data: { class: "max-w-3xl mx-auto" },
          elements: [
            {
              node: "5225d39eb",
              element: PARAGRAPH,
              data: {
                text: "We believe businesses deserve more than people to fill a shift. They need clear communication, thoughtful preparation, and the right level of operational support.",
                class: "text-muted-foreground text-lg mb-4",
              },
            },
            {
              node: "167e87247",
              element: PARAGRAPH,
              data: {
                text: "That is why we offer two flexible ways to work with us: personnel who join your client-supervised team, or a dedicated team scheduled, coordinated, and supervised by Primstone.",
                class: "text-muted-foreground text-lg mb-4",
              },
            },
            {
              node: "951f97ce9",
              element: PARAGRAPH,
              data: {
                text: "Our focus is straightforward: help clients stay staffed, organized, and confident in their day-to-day operations.",
                class: "text-muted-foreground text-lg mb-4",
              },
            },
          ],
        },
      ],
    },
    {
      node: "3957cc5f9",
      element: SECTION,
      data: { label: "Approach", class: "py-16 px-4 bg-secondary/25" },
      elements: [
        {
          node: "3975839f5",
          element: TEXT_BLOCK,
          data: { class: "max-w-3xl mx-auto" },
          elements: [
            {
              node: "fa86c9d7d",
              element: DIV,
              data: {
                tag: "div",
                class: "text-primary uppercase tracking-wider text-sm font-semibold mb-2",
                text: "OUR BUSINESS APPROACH",
              },
            },
            {
              node: "788de76b4",
              element: HEADING,
              data: { text: "Built Around Your Business", class: "mb-4 font-bold", level: "h2", size: "display" },
            },
            {
              node: "883458aab",
              element: PARAGRAPH,
              data: {
                text: "We start with your goals, your workflows, and the challenges your team faces. Then we recommend the right mix of staffing or managed-team support—backed by clear communication and practical coordination.",
                class: "text-muted-foreground text-lg mb-4",
              },
            },
          ],
        },
      ],
    },
    {
      node: "5d3bd9836",
      element: SECTION,
      data: { label: "MissionVision", class: "py-16 px-4" },
      elements: [
        {
          node: "4f9666563",
          element: ROW,
          data: { layout: "[50,50]", spacing: 3, class: "max-w-5xl mx-auto mb-6", vertical_alignment: "stretch" },
          elements: [
            {
              node: "7d6e12ac8",
              element: COL,
              data: { animation: "fade-up", animation_delay: "0" },
              elements: [
                {
                  node: "6ef26acaa",
                  element: PANEL,
                  data: {
                    bg_color: "none",
                    border_color: "none",
                    hoverable: false,
                    focusable: false,
                    backdrop_blur: false,
                    padding: "none",
                    rounded: "none",
                    label: "Our Mission panel",
                    class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm",
                  },
                  elements: [
                    {
                      node: "128d61fe2",
                      element: FEATURE_CARD,
                      data: {
                        icon: "Target",
                        text: "To deliver integrated workforce and operational solutions that help businesses coordinate people, manage service requirements, and address the demands of daily operations.",
                        class: "text-left",
                        variant: "plain",
                        align: "start",
                        icon_size: "md",
                        title: "Our Mission",
                      },
                    },
                  ],
                },
              ],
            },
            {
              node: "e6ab10fd4",
              element: COL,
              data: { animation: "fade-up", animation_delay: "150" },
              elements: [
                {
                  node: "56775da5d",
                  element: PANEL,
                  data: {
                    bg_color: "none",
                    border_color: "none",
                    hoverable: false,
                    focusable: false,
                    backdrop_blur: false,
                    padding: "none",
                    rounded: "none",
                    label: "Our Vision panel",
                    class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm",
                  },
                  elements: [
                    {
                      node: "1e70f8513",
                      element: FEATURE_CARD,
                      data: {
                        icon: "Eye",
                        text: "To establish Primstone Workforce Logistics as a respected business partner recognized for professional execution, operational accountability, responsible leadership, and lasting client relationships.",
                        class: "text-left",
                        variant: "plain",
                        align: "start",
                        icon_size: "md",
                        title: "Our Vision",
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
      node: "8b535099d",
      element: SECTION,
      data: { label: "Values", class: "py-16 px-4 bg-secondary/25" },
      elements: [
        {
          node: "7e8a0ba63",
          element: TEXT_BLOCK,
          data: { class: "text-center mb-10 max-w-3xl mx-auto [&_*]:!text-center [&_p]:!text-lg" },
          elements: [
            {
              node: "97f5a74cc",
              element: HEADING,
              data: { text: "Our Core Values", class: "mb-4 font-bold", level: "h2", size: "display" },
            },
          ],
        },
        {
          node: "b1bbad8de",
          element: ROW,
          data: { layout: "[33,33,33]", spacing: 3, class: "max-w-6xl mx-auto mb-6", vertical_alignment: "stretch" },
          elements: [
            {
              node: "3764adab8",
              element: COL,
              data: { animation: "fade-up", animation_delay: "0" },
              elements: [
                {
                  node: "8f61103d4",
                  element: PANEL,
                  data: {
                    bg_color: "none",
                    border_color: "none",
                    hoverable: false,
                    focusable: false,
                    backdrop_blur: false,
                    padding: "none",
                    rounded: "none",
                    label: "Integrity panel",
                    class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm",
                  },
                  elements: [
                    {
                      node: "97ada5b09",
                      element: FEATURE_CARD,
                      data: {
                        icon: "ShieldCheck",
                        text: "We believe ethical conduct, transparency, and honesty are fundamental to every business relationship.",
                        class: "text-left",
                        variant: "plain",
                        align: "start",
                        icon_size: "md",
                        title: "Integrity",
                      },
                    },
                  ],
                },
              ],
            },
            {
              node: "65535b58f",
              element: COL,
              data: { animation: "fade-up", animation_delay: "150" },
              elements: [
                {
                  node: "497e98adf",
                  element: PANEL,
                  data: {
                    bg_color: "none",
                    border_color: "none",
                    hoverable: false,
                    focusable: false,
                    backdrop_blur: false,
                    padding: "none",
                    rounded: "none",
                    label: "Accountability panel",
                    class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm",
                  },
                  elements: [
                    {
                      node: "41338be09",
                      element: FEATURE_CARD,
                      data: {
                        icon: "ClipboardCheck",
                        text: "We value clearly defined responsibilities, ownership of commitments, and professional follow-through.",
                        class: "text-left",
                        variant: "plain",
                        align: "start",
                        icon_size: "md",
                        title: "Accountability",
                      },
                    },
                  ],
                },
              ],
            },
            {
              node: "6c6d361e4",
              element: COL,
              data: { animation: "fade-up", animation_delay: "300" },
              elements: [
                {
                  node: "76974442a",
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
                      node: "79abc555c",
                      element: FEATURE_CARD,
                      data: {
                        icon: "Briefcase",
                        text: "We strive to maintain high standards in communication, leadership, and service execution.",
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
          ],
        },
        {
          node: "217e22113",
          element: ROW,
          data: { layout: "[50,50]", spacing: 3, class: "max-w-4xl mx-auto mb-6", vertical_alignment: "stretch" },
          elements: [
            {
              node: "9df217707",
              element: COL,
              data: { animation: "fade-up", animation_delay: "0" },
              elements: [
                {
                  node: "f2fe4e854",
                  element: PANEL,
                  data: {
                    bg_color: "none",
                    border_color: "none",
                    hoverable: false,
                    focusable: false,
                    backdrop_blur: false,
                    padding: "none",
                    rounded: "none",
                    label: "Operational Readiness panel",
                    class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm",
                  },
                  elements: [
                    {
                      node: "75e81f97d",
                      element: FEATURE_CARD,
                      data: {
                        icon: "Gauge",
                        text: "We recognize the importance of preparation, coordination, and understanding assignment requirements.",
                        class: "text-left",
                        variant: "plain",
                        align: "start",
                        icon_size: "md",
                        title: "Operational Readiness",
                      },
                    },
                  ],
                },
              ],
            },
            {
              node: "7cf61de8a",
              element: COL,
              data: { animation: "fade-up", animation_delay: "150" },
              elements: [
                {
                  node: "09d676c6c",
                  element: PANEL,
                  data: {
                    bg_color: "none",
                    border_color: "none",
                    hoverable: false,
                    focusable: false,
                    backdrop_blur: false,
                    padding: "none",
                    rounded: "none",
                    label: "Partnership panel",
                    class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm",
                  },
                  elements: [
                    {
                      node: "3963d2a9b",
                      element: FEATURE_CARD,
                      data: {
                        icon: "Handshake",
                        text: "We approach every client relationship with collaboration, respect, and an understanding of shared business objectives.",
                        class: "text-left",
                        variant: "plain",
                        align: "start",
                        icon_size: "md",
                        title: "Partnership",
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
      node: "d40a1697f",
      element: SECTION,
      data: { label: "Leadership", class: "py-16 px-4" },
      elements: [
        {
          node: "7ba661131",
          element: TEXT_BLOCK,
          data: { class: "text-center mb-10 max-w-3xl mx-auto [&_*]:!text-center [&_p]:!text-lg" },
          elements: [
            {
              node: "4da21b355",
              element: DIV,
              data: {
                tag: "div",
                class: "text-primary uppercase tracking-wider text-sm font-semibold mb-2",
                text: "LEADERSHIP",
              },
            },
            {
              node: "f2315402a",
              element: HEADING,
              data: {
                text: "Strategic Direction. Operational Experience.",
                class: "mb-4 font-bold",
                level: "h2",
                size: "display",
              },
            },
          ],
        },
        {
          node: "c767221fd",
          element: ROW,
          data: { layout: "[50,50]", spacing: 3, class: "max-w-5xl mx-auto mb-6", vertical_alignment: "stretch" },
          elements: [
            {
              node: "7cfb5219d",
              element: COL,
              data: { animation: "fade-up", animation_delay: "0" },
              elements: [
                {
                  node: "14cc306d7",
                  element: PANEL,
                  data: {
                    bg_color: "none",
                    border_color: "none",
                    hoverable: false,
                    focusable: false,
                    backdrop_blur: false,
                    padding: "none",
                    rounded: "none",
                    label: "Mercedes Grullon Colon",
                    class: "p-8 h-full rounded-xl bg-card border border-border shadow-sm",
                  },
                  elements: [
                    {
                      node: "d1dd8cc20",
                      element: DIV,
                      data: { class: "w-28 mb-4" },
                      elements: [
                        {
                          node: "c74d15a1c",
                          element: IMAGE,
                          data: {
                            class: "rounded-full overflow-hidden bg-muted ring-4 ring-primary/15",
                            aspect_ratio: "1:1",
                            background_position: "top",
                            alt: "Mercedes Grullon Colon, Primstone Workforce Logistics",
                          },
                        },
                      ],
                    },
                    {
                      node: "50fb25d9e",
                      element: HEADING,
                      data: { text: "Mercedes Grullon Colon", class: "text-xl font-bold mb-1", level: "h3", size: "xl" },
                    },
                    {
                      node: "11b21db2b",
                      element: DIV,
                      data: {
                        tag: "div",
                        class: "text-primary font-semibold text-sm uppercase tracking-wide mb-4",
                        text: "Chief Executive Officer",
                      },
                    },
                    {
                      node: "01a534e83",
                      element: PARAGRAPH,
                      data: {
                        text: "Mercedes Grullon Colon is an entrepreneur and business leader with more than a decade of experience in operational leadership, multi-location management, and business development.",
                        class: "text-muted-foreground text-sm leading-relaxed mb-3",
                      },
                    },
                    {
                      node: "87b3f594f",
                      element: PARAGRAPH,
                      data: {
                        text: "Her experience combines strategic business development with practical operational management, emphasizing organizational growth, client relationships, service delivery, and sustainable business development.",
                        class: "text-muted-foreground text-sm leading-relaxed mb-3",
                      },
                    },
                    {
                      node: "a2b825c6a",
                      element: PARAGRAPH,
                      data: {
                        text: "As Chief Executive Officer, Mercedes leads Primstone’s corporate direction, organizational development, business relationships, and long-term growth strategy.",
                        class: "text-muted-foreground text-sm leading-relaxed mb-3",
                      },
                    },
                  ],
                },
              ],
            },
            {
              node: "2df4fdc40",
              element: COL,
              data: { animation: "fade-up", animation_delay: "150" },
              elements: [
                {
                  node: "d5bb72fb9",
                  element: PANEL,
                  data: {
                    bg_color: "none",
                    border_color: "none",
                    hoverable: false,
                    focusable: false,
                    backdrop_blur: false,
                    padding: "none",
                    rounded: "none",
                    label: "Haile M. Hernandez",
                    class: "p-8 h-full rounded-xl bg-card border border-border shadow-sm",
                  },
                  elements: [
                    {
                      node: "d22585a91",
                      element: DIV,
                      data: { class: "w-28 mb-4" },
                      elements: [
                        {
                          node: "c9ee83737",
                          element: IMAGE,
                          data: {
                            class: "rounded-full overflow-hidden bg-muted ring-4 ring-primary/15",
                            aspect_ratio: "1:1",
                            background_position: "top",
                            alt: "Haile M. Hernandez, Primstone Workforce Logistics",
                          },
                        },
                      ],
                    },
                    {
                      node: "e158b7c7e",
                      element: HEADING,
                      data: { text: "Haile M. Hernandez", class: "text-xl font-bold mb-1", level: "h3", size: "xl" },
                    },
                    {
                      node: "945c611f2",
                      element: DIV,
                      data: {
                        tag: "div",
                        class: "text-primary font-semibold text-sm uppercase tracking-wide mb-4",
                        text: "President",
                      },
                    },
                    {
                      node: "6d13a1929",
                      element: PARAGRAPH,
                      data: {
                        text: "Haile M. Hernandez brings executive experience in enterprise strategy, operations, organizational leadership, and performance improvement.",
                        class: "text-muted-foreground text-sm leading-relaxed mb-3",
                      },
                    },
                    {
                      node: "5d233e2ba",
                      element: PARAGRAPH,
                      data: {
                        text: "His background includes leading cross-functional initiatives, translating business requirements into actionable strategies, and aligning people and processes with organizational objectives.",
                        class: "text-muted-foreground text-sm leading-relaxed mb-3",
                      },
                    },
                    {
                      node: "1fa754516",
                      element: PARAGRAPH,
                      data: {
                        text: "As President, Haile contributes to Primstone’s strategic development, operational planning, client engagement, service design, workforce coordination, and business growth.",
                        class: "text-muted-foreground text-sm leading-relaxed mb-3",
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
      node: "fd337ba63",
      element: SECTION,
      data: { label: "Foundation", class: "py-16 px-4 bg-secondary/25" },
      elements: [
        {
          node: "45501dc2f",
          element: TEXT_BLOCK,
          data: { class: "text-center max-w-3xl mx-auto [&_*]:!text-center [&_p]:!text-lg" },
          elements: [
            {
              node: "7db414417",
              element: ICON,
              data: { icon: "HeartHandshake", class: "text-primary mx-auto mb-3 w-10 h-10" },
            },
            {
              node: "cabe206a5",
              element: DIV,
              data: {
                tag: "div",
                class: "text-primary uppercase tracking-wider text-sm font-semibold mb-2",
                text: "OUR FOUNDATION",
              },
            },
            {
              node: "a3d6e0b56",
              element: HEADING,
              data: {
                text: "Faith in Our Foundation. Excellence in Our Execution.",
                class: "mb-4 font-bold",
                level: "h2",
                size: "display",
              },
            },
            {
              node: "3673eb588",
              element: PARAGRAPH,
              data: {
                text: "Our values are grounded in faith, integrity, responsibility, and respect.",
                class: "text-muted-foreground text-lg mb-4",
              },
            },
            {
              node: "4334f46e7",
              element: PARAGRAPH,
              data: {
                text: "These principles guide our leadership, influence our professional relationships, and shape the way we approach business commitments.",
                class: "text-muted-foreground text-lg",
              },
            },
          ],
        },
        {
          node: "ae299cc3f",
          element: ROW,
          data: { class: "w-full max-w-sm mx-auto mt-6 gap-4 justify-center", layout: "[100]", spacing: 2 },
          elements: [
            {
              node: "b5b702a68",
              element: COL,
              data: { class: "text-center" },
              elements: [
                {
                  node: "fe11e0155",
                  element: LINK,
                  data: {
                    label: "Connect With Our Leadership Team",
                    to: "/contact",
                    variant: "primary",
                    class: "inline-block w-full text-center bg-primary text-primary-foreground hover:bg-primary/90 px-6 py-3 rounded-lg font-semibold",
                  },
                },
              ],
            },
          ],
        },
        {
          node: "aee7fd502",
          element: ROW,
          data: { class: "w-full max-w-sm mx-auto mt-3 gap-4 justify-center", layout: "[100]", spacing: 2 },
          elements: [
            {
              node: "9c9ba924b",
              element: COL,
              data: { class: "text-center" },
              elements: [
                {
                  node: "16fcabda6",
                  element: LINK,
                  data: {
                    label: "Download Our Corporate Capability Statement",
                    to: "/capability-statement",
                    variant: "secondary",
                    class: "inline-block w-full text-center border border-primary text-primary hover:bg-primary/10 px-6 py-3 rounded-lg font-semibold",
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
  seo: "{\"title\":\"About Primstone | Workforce & Operational Solutions\",\"description\":\"Learn about Primstone Workforce Logistics, a woman-owned and minority-owned business offering staffing and managed operational services.\"}",
});
