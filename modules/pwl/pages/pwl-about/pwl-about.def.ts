// The entity's definition, written by the Loopar designer.
export default defineEntity({
  name: "Pwl About",
  module: "pwl",
  enable_history: 0,
  enable_comments: 0,
  share_accept: "",
  doc_structure: [
    {
      node: "96a55caa7",
      element: BANNER,
      data: {
        text: "About Primstone Workforce Logistics",
        class: "min-h-[50vh] bg-gradient-to-b from-[#0d2b20]/85 via-[#0d2b20]/70 to-[#164A36]/60 md:bg-gradient-to-r md:from-[#0d2b20] md:from-30% md:via-[#164A36]/85 md:via-50% md:to-[#164A36]/10 md:to-75%",
        background_image: [
          {
            name: "15_About_Banner.webp",
            size: 52672,
            type: "image",
            src: "https://res.cloudinary.com/dxwex1ys6/image/upload/v1798480856/loopar/dev/pwl/public/15_About_Banner_bpg1m1.webp",
            previewSrc: "https://res.cloudinary.com/dxwex1ys6/image/upload/c_fill,w_200,h_200,f_auto,q_auto/v1798480856/loopar/dev/pwl/public/15_About_Banner_bpg1m1.webp",
          },
        ],
        background_class: "max-md:[&>*]:![background-position:72%_center]",
        background_color: "{\"r\":13,\"g\":43,\"b\":32,\"a\":1}",
        background_blend_mode: "normal",
        background_size: "cover",
        background_position: "20% 5%",
        animation: "drift-right",
        animation_duration: "2500",
      },
      elements: [
        {
          node: "952e11b35",
          element: DIV,
          data: {
            class: "w-full max-w-6xl mx-auto px-4 py-10 md:py-14 text-white [&_p]:!text-[#F4F5F1] [&_p]:!text-lg",
          },
          elements: [
            {
              node: "6eb88d661",
              element: ROW,
              data: { layout: "[58,42]", spacing: 4, class: "items-center" },
              elements: [
                {
                  node: "0f49a471e",
                  element: COL,
                  data: {},
                  elements: [
                    {
                      node: "d730b99ec",
                      element: DIV,
                      data: {
                        class: "text-[#A8BDA7] uppercase tracking-wider text-sm font-semibold mb-3",
                        text: "ABOUT PRIMSTONE",
                        animation: "fade-right",
                        animation_duration: "800",
                      },
                    },
                    {
                      node: "ac441f0f2",
                      element: HEADING,
                      data: {
                        text: "About Primstone Workforce Logistics",
                        class: "mb-4 font-bold !text-white",
                        level: "h1",
                        size: "display",
                        animation: "fade-up",
                        animation_delay: "100",
                        animation_duration: "800",
                      },
                    },
                    {
                      node: "142f01bb8",
                      element: DIV,
                      data: {
                        tag: "div",
                        class: "text-xl md:text-2xl font-medium !text-[#F4F5F1] mb-4",
                        text: "Strategic Leadership. Operational Excellence. Measurable Business Value.",
                        animation: "fade-up",
                        animation_delay: "200",
                        animation_duration: "800",
                      },
                    },
                    {
                      node: "4d11ff4df",
                      element: PARAGRAPH,
                      data: {
                        text: "Primstone Workforce Logistics LLC is a woman-owned and minority-owned business specializing in integrated workforce management and operational solutions that align people, processes and performance with clients' strategic business objectives.",
                        class: "text-base md:text-lg !text-[#F4F5F1]/85 mb-6",
                        animation: "fade-up",
                        animation_delay: "300",
                        animation_duration: "800",
                      },
                    },
                  ],
                },
                { node: "50f108aab", element: COL, data: { class: "hidden md:block" } },
              ],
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
                text: "Our approach combines experienced executive leadership, disciplined operational management, financial acumen and technology-enabled performance oversight to support workforce productivity, cost efficiency, service excellence and operational continuity.",
                class: "text-muted-foreground text-lg mb-4",
              },
            },
            {
              node: "167e87247",
              element: PARAGRAPH,
              data: {
                text: "Through our Managed Workforce & Operational Solutions and Workforce Staffing Solutions, we align service delivery with each client's operational priorities, business requirements and performance expectations.",
                class: "text-muted-foreground text-lg mb-4",
              },
            },
            {
              node: "951f97ce9",
              element: PARAGRAPH,
              data: {
                text: "Our commitment extends beyond workforce deployment. We focus on delivering measurable business value, strengthening operational performance and fostering long-term commercial partnerships grounded in integrity, reliability and accountability.",
                class: "text-muted-foreground text-lg mb-4",
              },
            },
            {
              node: "44e52c773",
              element: PARAGRAPH,
              data: {
                text: "Our business model supports clients' strategic sourcing and supplier diversity objectives while maintaining a focus on operational excellence, financial value and long-term commercial success.",
                class: "text-muted-foreground text-lg mb-4",
              },
            },
          ],
        },
        {
          node: "e7f01e18d",
          element: ROW,
          data: { layout: "[33,33,33]", spacing: 4, class: "max-w-5xl mx-auto mt-8" },
          elements: [
            {
              node: "df2a5bb17",
              element: COL,
              data: {},
              elements: [
                {
                  node: "ed9062eba",
                  element: PANEL,
                  data: {
                    bg_color: "none",
                    border_color: "none",
                    hoverable: false,
                    focusable: false,
                    backdrop_blur: false,
                    padding: "none",
                    rounded: "none",
                    label: "Strategic Leadership panel",
                    class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm",
                  },
                  elements: [
                    {
                      node: "a46b19738",
                      element: FEATURE_CARD,
                      data: {
                        title: "Strategic Leadership",
                        text: "",
                        class: "text-left",
                        variant: "plain",
                        icon_position: "inline",
                        align: "start",
                        icon_size: "md",
                        icon: "Compass",
                      },
                    },
                  ],
                },
              ],
            },
            {
              node: "8a1487b0e",
              element: COL,
              data: {},
              elements: [
                {
                  node: "2241797e4",
                  element: PANEL,
                  data: {
                    bg_color: "none",
                    border_color: "none",
                    hoverable: false,
                    focusable: false,
                    backdrop_blur: false,
                    padding: "none",
                    rounded: "none",
                    label: "Operational Excellence panel",
                    class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm",
                  },
                  elements: [
                    {
                      node: "9465b9306",
                      element: FEATURE_CARD,
                      data: {
                        title: "Operational Excellence",
                        text: "",
                        class: "text-left",
                        variant: "plain",
                        icon_position: "inline",
                        align: "start",
                        icon_size: "md",
                        icon: "Settings",
                      },
                    },
                  ],
                },
              ],
            },
            {
              node: "129730237",
              element: COL,
              data: {},
              elements: [
                {
                  node: "6a8ba753e",
                  element: PANEL,
                  data: {
                    bg_color: "none",
                    border_color: "none",
                    hoverable: false,
                    focusable: false,
                    backdrop_blur: false,
                    padding: "none",
                    rounded: "none",
                    label: "Performance Accountability panel",
                    class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm",
                  },
                  elements: [
                    {
                      node: "1fe832437",
                      element: FEATURE_CARD,
                      data: {
                        title: "Performance Accountability",
                        text: "",
                        class: "text-left",
                        variant: "plain",
                        icon_position: "inline",
                        align: "start",
                        icon_size: "md",
                        icon: "ChartColumn",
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
                class: "text-primary uppercase tracking-wider text-sm font-semibold mb-2",
                text: "OUR BUSINESS PHILOSOPHY",
              },
            },
            {
              node: "788de76b4",
              element: HEADING,
              data: {
                text: "Built Around Your Business. Driven by Your Success.",
                class: "mb-4 font-bold",
                level: "h2",
                size: "display",
              },
            },
            {
              node: "883458aab",
              element: PARAGRAPH,
              data: {
                text: "At Primstone, we view workforce management as a strategic business function that directly influences operational performance, financial results and competitive advantage.",
                class: "text-muted-foreground text-lg mb-4",
              },
            },
            {
              node: "898551490",
              element: PARAGRAPH,
              data: {
                text: "Our business philosophy centers on understanding each client's commercial priorities, aligning resources with business objectives and delivering services through clearly defined responsibilities and transparent communication.",
                class: "text-muted-foreground text-lg mb-4",
              },
            },
            {
              node: "02ff8e996",
              element: PARAGRAPH,
              data: {
                text: "We believe the strongest commercial partnerships are built on mutual trust, responsiveness and accountability—creating lasting value through a shared commitment to business success.",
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
          node: "eaed77492",
          element: TEXT_BLOCK,
          data: { class: "text-center mb-6 max-w-3xl mx-auto [&_*]:!text-center" },
          elements: [
            {
              node: "18bcdace4",
              element: DIV,
              data: {
                tag: "div",
                class: "text-primary uppercase tracking-wider text-sm font-semibold mb-2",
                text: "OUR PURPOSE & DIRECTION",
              },
            },
          ],
        },
        {
          node: "4f9666563",
          element: ROW,
          data: { layout: "[50,50]", spacing: 3, class: "max-w-5xl mx-auto mb-6", vertical_alignment: "stretch" },
          elements: [
            {
              node: "7d6e12ac8",
              element: COL,
              data: { animation: "fade-up" },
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
                        text: "To deliver integrated workforce and operational solutions that strengthen operational and financial performance, elevate service standards and create lasting value for our clients, employees and business partners.",
                        class: "text-left",
                        variant: "plain",
                        icon_position: "top",
                        align: "start",
                        icon_size: "lg",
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
                        text: "To set the standard for excellence in workforce management and operational service delivery, distinguished by innovation, exceptional service and measurable business outcomes.",
                        class: "text-left",
                        variant: "plain",
                        icon_position: "top",
                        align: "start",
                        icon_size: "lg",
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
      node: "d40a1697f",
      element: SECTION,
      data: { label: "Leadership", class: "py-16 px-4 bg-secondary/25 scroll-mt-20", id: "leadership" },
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
                class: "text-primary uppercase tracking-wider text-sm font-semibold mb-2",
                text: "EXECUTIVE LEADERSHIP",
              },
            },
            {
              node: "f2315402a",
              element: HEADING,
              data: {
                text: "Strategic Direction. Operational Expertise.",
                class: "mb-4 font-bold",
                level: "h2",
                size: "display",
              },
            },
            {
              node: "bf22c869d",
              element: PARAGRAPH,
              data: {
                text: "Primstone's executive leadership brings together extensive professional experience in business management, workforce operations, financial oversight, enterprise strategy and organizational performance.",
                class: "text-muted-foreground text-lg mb-4",
              },
            },
            {
              node: "187ee3534",
              element: PARAGRAPH,
              data: {
                text: "Under the direction of Chief Executive Officer Mercedes Grullon Colon, our leadership combines strategic business acumen with practical operational expertise, providing the executive direction and management discipline that guide our commercial operations.",
                class: "text-muted-foreground text-lg mb-4",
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
              data: { animation: "fade-up" },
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
                            animation_duration: 1000,
                            aspect_ratio: "1:1",
                            background_image: [
                              { name: "1796764746788.jpeg", size: 182610, type: "image/jpeg" },
                            ],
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
                        class: "text-primary font-semibold text-sm uppercase tracking-wide mb-4",
                        text: "Chief Executive Officer",
                      },
                    },
                    {
                      node: "01a534e83",
                      element: PARAGRAPH,
                      data: {
                        text: "Mercedes Grullon Colon is an entrepreneur and business transformation leader who combines human capital management, financial acumen and technological innovation. Her professional accomplishments span business modernization, workforce development and the implementation of technology solutions across multiple business locations.",
                        class: "text-muted-foreground text-sm leading-relaxed mb-3",
                      },
                    },
                    {
                      node: "87b3f594f",
                      element: PARAGRAPH,
                      data: {
                        text: "As Chief Executive Officer of Primstone Workforce Logistics, Mercedes directs the company's strategic vision, commercial growth and operational direction. Her leadership integrates people, processes and technology to align workforce performance with clients' strategic business objectives, optimize operational efficiency and strengthen profitability.",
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
                            animation_duration: 1000,
                            aspect_ratio: "1:1",
                            background_image: [
                              { name: "1796755159289.jpeg", size: 178406, type: "image/jpeg" },
                            ],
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
                      data: { class: "text-primary font-semibold text-sm uppercase tracking-wide mb-4", text: "President" },
                    },
                    {
                      node: "6d13a1929",
                      element: PARAGRAPH,
                      data: {
                        text: "Haile M. Hernandez is a business strategist and operations executive whose expertise lies in transforming complex operations into efficient, scalable and financially sustainable business solutions. His leadership experience spans complex, multi-state operations, large-scale workforce initiatives and multimillion-dollar resource management, with process improvements generating more than $3 million in administrative savings.",
                        class: "text-muted-foreground text-sm leading-relaxed mb-3",
                      },
                    },
                    {
                      node: "5d233e2ba",
                      element: PARAGRAPH,
                      data: {
                        text: "At Primstone Workforce Logistics, Haile focuses on strategic commercial partnerships and the development of scalable operational solutions that translate clients' business priorities into measurable performance and sustainable business value.",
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
      node: "8b535099d",
      element: SECTION,
      data: { label: "Values", class: "py-16 px-4" },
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
          node: "3ba76ff4c",
          element: ROW,
          data: { layout: "[33,33,33]", spacing: 4, class: "max-w-6xl mx-auto mb-6" },
          elements: [
            {
              node: "719f0d067",
              element: COL,
              data: {},
              elements: [
                {
                  node: "caf203a22",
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
                      node: "3126d41d6",
                      element: FEATURE_CARD,
                      data: {
                        title: "Integrity",
                        text: "Conducting business with honesty, transparency and ethical responsibility in every professional relationship.",
                        class: "text-center",
                        variant: "plain",
                        icon_position: "top",
                        align: "center",
                        icon_size: "md",
                        icon: "ShieldCheck",
                      },
                    },
                  ],
                },
              ],
            },
            {
              node: "9f7e94947",
              element: COL,
              data: {},
              elements: [
                {
                  node: "f713c5f32",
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
                      node: "396cc96d3",
                      element: FEATURE_CARD,
                      data: {
                        title: "Accountability",
                        text: "Taking ownership of our commitments, decisions and performance.",
                        class: "text-center",
                        variant: "plain",
                        icon_position: "top",
                        align: "center",
                        icon_size: "md",
                        icon: "ClipboardCheck",
                      },
                    },
                  ],
                },
              ],
            },
            {
              node: "838f9b3eb",
              element: COL,
              data: {},
              elements: [
                {
                  node: "7780c171d",
                  element: PANEL,
                  data: {
                    bg_color: "none",
                    border_color: "none",
                    hoverable: false,
                    focusable: false,
                    backdrop_blur: false,
                    padding: "none",
                    rounded: "none",
                    label: "Professional Excellence panel",
                    class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm",
                  },
                  elements: [
                    {
                      node: "dd84c0488",
                      element: FEATURE_CARD,
                      data: {
                        title: "Professional Excellence",
                        text: "Upholding high standards of professionalism, quality and continuous improvement.",
                        class: "text-center",
                        variant: "plain",
                        icon_position: "top",
                        align: "center",
                        icon_size: "md",
                        icon: "Award",
                      },
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          node: "b1a61eed8",
          element: ROW,
          data: { layout: "[33,33,33]", spacing: 4, class: "max-w-6xl mx-auto mb-6" },
          elements: [
            {
              node: "bf9b4af8f",
              element: COL,
              data: {},
              elements: [
                {
                  node: "853777428",
                  element: PANEL,
                  data: {
                    bg_color: "none",
                    border_color: "none",
                    hoverable: false,
                    focusable: false,
                    backdrop_blur: false,
                    padding: "none",
                    rounded: "none",
                    label: "Operational Discipline panel",
                    class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm",
                  },
                  elements: [
                    {
                      node: "2b9182038",
                      element: FEATURE_CARD,
                      data: {
                        title: "Operational Discipline",
                        text: "Applying consistency, precision and sound judgment to the execution of our responsibilities.",
                        class: "text-center",
                        variant: "plain",
                        icon_position: "top",
                        align: "center",
                        icon_size: "md",
                        icon: "Target",
                      },
                    },
                  ],
                },
              ],
            },
            {
              node: "ba03d586a",
              element: COL,
              data: {},
              elements: [
                {
                  node: "209d5e026",
                  element: PANEL,
                  data: {
                    bg_color: "none",
                    border_color: "none",
                    hoverable: false,
                    focusable: false,
                    backdrop_blur: false,
                    padding: "none",
                    rounded: "none",
                    label: "Respect & Opportunity panel",
                    class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm",
                  },
                  elements: [
                    {
                      node: "f35cc1e0c",
                      element: FEATURE_CARD,
                      data: {
                        title: "Respect & Opportunity",
                        text: "Valuing individuals, fostering professional growth and promoting meaningful workforce opportunities.",
                        class: "text-center",
                        variant: "plain",
                        icon_position: "top",
                        align: "center",
                        icon_size: "md",
                        icon: "HeartHandshake",
                      },
                    },
                  ],
                },
              ],
            },
            {
              node: "3b4ad11bf",
              element: COL,
              data: {},
              elements: [
                {
                  node: "64c95be82",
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
                      node: "9909448d7",
                      element: FEATURE_CARD,
                      data: {
                        title: "Partnership",
                        text: "Building lasting business relationships through mutual trust, responsiveness and shared commitment to success.",
                        class: "text-center",
                        variant: "plain",
                        icon_position: "top",
                        align: "center",
                        icon_size: "md",
                        icon: "Handshake",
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
                text: "Grounded in faith, integrity, respect and responsibility, Primstone upholds these principles through ethical business practices, professional excellence and accountability in every commercial relationship.",
                class: "text-muted-foreground text-lg mb-4",
              },
            },
          ],
        },
      ],
    },
    {
      node: "5c1cf916d",
      element: SECTION,
      data: { label: "FinalCta", class: "py-20 px-4" },
      elements: [
        {
          node: "098c67e4d",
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
              node: "807ae82c1",
              element: DIV,
              data: {
                tag: "div",
                class: "text-[#A8BDA7] uppercase tracking-wider text-sm font-semibold mb-3 text-center",
                text: "CONNECT WITH OUR LEADERSHIP",
              },
            },
            {
              node: "159af249d",
              element: HEADING,
              data: {
                text: "Building Strategic Business Partnerships",
                class: "mb-4 font-bold !text-white text-center",
                level: "h2",
                size: "display",
              },
            },
            {
              node: "06bd4a942",
              element: PARAGRAPH,
              data: {
                text: "Connect directly with our executive leadership team to discuss your business priorities, operational requirements and opportunities for a strategic commercial partnership.",
                class: "text-lg mb-6 max-w-2xl mx-auto text-primary-foreground/90",
              },
            },
            {
              node: "36ad72805",
              element: ROW,
              data: { layout: "[100]", spacing: 4, class: "w-full max-w-md mx-auto mt-2 gap-4 justify-center" },
              elements: [
                {
                  node: "664edb84b",
                  element: COL,
                  data: {},
                  elements: [
                    {
                      node: "fe11e0155",
                      element: LINK,
                      data: {
                        label: "Request a Business Consultation",
                        to: "/contact#business-inquiry",
                        variant: "secondary",
                        class: "inline-block w-full text-center bg-background text-primary hover:bg-background/90 px-6 py-3 rounded-lg font-semibold",
                      },
                    },
                    {
                      node: "16fcabda6",
                      element: LINK,
                      data: {
                        label: "Download Our Corporate Capability Statement",
                        to: "/capability-statement",
                        variant: "ghost",
                        class: "inline-block w-full text-center border border-white/60 !text-white hover:bg-white/10 px-6 py-3 rounded-lg font-semibold mt-3",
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
  seo: "{\"title\":\"About Primstone Workforce Logistics | Executive Leadership\",\"description\":\"Primstone Workforce Logistics LLC is a woman-owned and minority-owned business specializing in integrated workforce management and operational solutions.\"}",
  __version__: 3,
  __ENTITY__: "Page Builder",
});
