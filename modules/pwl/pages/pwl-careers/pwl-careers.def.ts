// The entity's definition, written by the Loopar designer.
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
        text: "Build Your Career. Be Part of Operational Excellence.",
        class: "bg-gradient-to-b from-[#0d2b20]/85 via-[#0d2b20]/70 to-[#164A36]/60 md:bg-gradient-to-l md:from-[#0d2b20] md:from-30% md:via-[#164A36]/85 md:via-50% md:to-[#164A36]/10 md:to-75%",
        background_image: [
          {
            name: "17_Careers_Banner.webp",
            size: 70132,
            type: "image",
            src: "https://res.cloudinary.com/dxwex1ys6/image/upload/v1798480857/loopar/dev/pwl/public/17_Careers_Banner_dlcial.webp",
            previewSrc: "https://res.cloudinary.com/dxwex1ys6/image/upload/c_fill,w_200,h_200,f_auto,q_auto/v1798480857/loopar/dev/pwl/public/17_Careers_Banner_dlcial.webp",
          },
        ],
        background_class: "-scale-x-100 max-md:[&>*]:![background-position:72%_center]",
        background_color: "{\"r\":13,\"g\":43,\"b\":32,\"a\":1}",
        background_blend_mode: "normal",
        background_size: "cover",
        background_position: "20% 12%",
        animation: "drift-right",
        animation_duration: "2500",
        full_height: 1,
      },
      elements: [
        {
          node: "7638ff280",
          element: DIV,
          data: {
            class: "w-full max-w-6xl mx-auto px-4 py-10 md:py-14 text-white [&_p]:!text-[#F4F5F1] [&_p]:!text-lg md:[@media(max-height:950px)]:!py-6 md:[@media(max-height:950px)]:[&_h1]:!text-5xl md:[@media(max-height:950px)]:[&_h1]:!mb-3 md:[@media(max-height:950px)]:[&_p]:!text-base md:[@media(max-height:950px)]:[&_p]:!leading-snug md:[@media(max-height:950px)]:[&_p]:!mb-3",
          },
          elements: [
            {
              node: "7318e6be8",
              element: ROW,
              data: { layout: "[42,58]", spacing: 4, class: "items-center" },
              elements: [
                { node: "c7460fd0f", element: COL, data: { class: "hidden md:block" } },
                {
                  node: "aa7d4f84f",
                  element: COL,
                  data: {},
                  elements: [
                    {
                      node: "8732863b4",
                      element: DIV,
                      data: {
                        tag: "div",
                        class: "text-[#A8BDA7] uppercase tracking-wider text-sm font-semibold mb-3",
                        text: "CAREERS AT PRIMSTONE",
                        animation: "fade-right",
                        animation_duration: "800",
                      },
                    },
                    {
                      node: "7b8b65e66",
                      element: HEADING,
                      data: {
                        text: "Build Your Career. Be Part of Operational Excellence.",
                        class: "mb-4 font-bold !text-white",
                        level: "h1",
                        size: "display",
                        animation: "fade-up",
                        animation_delay: "100",
                        animation_duration: "800",
                      },
                    },
                    {
                      node: "403f84545",
                      element: PARAGRAPH,
                      data: {
                        text: "At Primstone Workforce Logistics, we believe exceptional service begins with exceptional people. We welcome motivated individuals who value professionalism, teamwork and accountability and are committed to delivering quality service.",
                        class: "text-base md:text-lg !text-[#F4F5F1]/85 mb-6",
                        animation: "fade-up",
                        animation_delay: "200",
                        animation_duration: "800",
                      },
                    },
                    {
                      node: "8459a1d57",
                      element: PARAGRAPH,
                      data: {
                        text: "Explore opportunities to contribute your talents, develop your skills and grow professionally across diverse industries.",
                        class: "text-base md:text-lg !text-[#F4F5F1]/85 mb-6",
                        animation: "fade-up",
                        animation_delay: "300",
                        animation_duration: "800",
                      },
                    },
                    {
                      node: "927dcef74",
                      element: ROW,
                      data: { layout: "[100]", spacing: 4, class: "w-full max-w-xs gap-4", animation: "fade-up", animation_delay: "400", animation_duration: "800" },
                      elements: [
                        {
                          node: "9a4ff2e9b",
                          element: COL,
                          data: {},
                          elements: [
                            {
                              node: "6a5ff347b",
                              element: LINK,
                              data: {
                                label: "Explore Career Opportunities",
                                to: "/careers#career-paths",
                                variant: "secondary",
                                class: "inline-block w-full text-center bg-[#F4F5F1] !text-[#164A36] hover:bg-white px-6 py-3 rounded-lg font-semibold",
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
        },
      ],
    },
    {
      node: "28ddcba3e",
      element: SECTION,
      data: { label: "CareerPaths", class: "py-16 px-4 scroll-mt-20", id: "career-paths" },
      elements: [
        {
          node: "905ae3ed2",
          element: TEXT_BLOCK,
          data: { class: "text-center mb-10 max-w-3xl mx-auto [&_*]:!text-center [&_p]:!text-lg" },
          elements: [
            {
              node: "6edce8b4a",
              element: DIV,
              data: {
                tag: "div",
                class: "text-primary uppercase tracking-wider text-sm font-semibold mb-2",
                text: "CAREER OPPORTUNITIES",
              },
            },
            {
              node: "2177b9e35",
              element: HEADING,
              data: { text: "Explore Career Paths", class: "mb-4 font-bold", level: "h2", size: "display" },
            },
            {
              node: "49a18fc3d",
              element: PARAGRAPH,
              data: {
                text: "Discover opportunities aligned with your skills, experience and professional interests.",
                class: "text-muted-foreground text-lg mb-4",
              },
            },
          ],
        },
        {
          node: "93982dddb",
          element: DIV,
          data: { class: "w-full space-y-4 mb-6" },
          elements: [
            {
              node: "6efe67a15",
              element: ROW,
              data: { layout: "[33,33,33]", spacing: 4, class: "max-w-6xl mx-auto" },
              elements: [
                {
                  node: "ff2d21188",
                  element: COL,
                  data: {},
                  elements: [
                    {
                      node: "26068d9cc",
                      element: PANEL,
                      data: {
                        bg_color: "none",
                        border_color: "none",
                        hoverable: false,
                        focusable: false,
                        backdrop_blur: false,
                        padding: "none",
                        rounded: "none",
                        label: "Fleet & Vehicle Operations panel",
                        class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm",
                      },
                      elements: [
                        {
                          node: "2aa8eccb4",
                          element: FEATURE_CARD,
                          data: {
                            title: "Fleet & Vehicle Operations",
                            text: "",
                            class: "text-left",
                            variant: "plain",
                            icon_position: "inline",
                            align: "start",
                            icon_size: "md",
                            icon: "Car",
                          },
                        },
                      ],
                    },
                  ],
                },
                {
                  node: "ee4c5208e",
                  element: COL,
                  data: {},
                  elements: [
                    {
                      node: "a1e6c3b53",
                      element: PANEL,
                      data: {
                        bg_color: "none",
                        border_color: "none",
                        hoverable: false,
                        focusable: false,
                        backdrop_blur: false,
                        padding: "none",
                        rounded: "none",
                        label: "Logistics & Dispatch Coordination panel",
                        class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm",
                      },
                      elements: [
                        {
                          node: "6659d4bda",
                          element: FEATURE_CARD,
                          data: {
                            title: "Logistics & Dispatch Coordination",
                            text: "",
                            class: "text-left",
                            variant: "plain",
                            icon_position: "inline",
                            align: "start",
                            icon_size: "md",
                            icon: "Truck",
                          },
                        },
                      ],
                    },
                  ],
                },
                {
                  node: "239969d5f",
                  element: COL,
                  data: {},
                  elements: [
                    {
                      node: "8a38343e6",
                      element: PANEL,
                      data: {
                        bg_color: "none",
                        border_color: "none",
                        hoverable: false,
                        focusable: false,
                        backdrop_blur: false,
                        padding: "none",
                        rounded: "none",
                        label: "Customer & Guest Services panel",
                        class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm",
                      },
                      elements: [
                        {
                          node: "095180887",
                          element: FEATURE_CARD,
                          data: {
                            title: "Customer & Guest Services",
                            text: "",
                            class: "text-left",
                            variant: "plain",
                            icon_position: "inline",
                            align: "start",
                            icon_size: "md",
                            icon: "ConciergeBell",
                          },
                        },
                      ],
                    },
                  ],
                },
              ],
            },
            {
              node: "fcffb19d9",
              element: ROW,
              data: { layout: "[33,33,33]", spacing: 4, class: "max-w-6xl mx-auto" },
              elements: [
                {
                  node: "99df419c1",
                  element: COL,
                  data: {},
                  elements: [
                    {
                      node: "1652142bf",
                      element: PANEL,
                      data: {
                        bg_color: "none",
                        border_color: "none",
                        hoverable: false,
                        focusable: false,
                        backdrop_blur: false,
                        padding: "none",
                        rounded: "none",
                        label: "Administrative Support panel",
                        class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm",
                      },
                      elements: [
                        {
                          node: "5ec2a4d3c",
                          element: FEATURE_CARD,
                          data: {
                            title: "Administrative Support",
                            text: "",
                            class: "text-left",
                            variant: "plain",
                            icon_position: "inline",
                            align: "start",
                            icon_size: "md",
                            icon: "ClipboardList",
                          },
                        },
                      ],
                    },
                  ],
                },
                {
                  node: "b69d57f15",
                  element: COL,
                  data: {},
                  elements: [
                    {
                      node: "652a58cbc",
                      element: PANEL,
                      data: {
                        bg_color: "none",
                        border_color: "none",
                        hoverable: false,
                        focusable: false,
                        backdrop_blur: false,
                        padding: "none",
                        rounded: "none",
                        label: "Site & Facility Operations panel",
                        class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm",
                      },
                      elements: [
                        {
                          node: "3a62e69c4",
                          element: FEATURE_CARD,
                          data: {
                            title: "Site & Facility Operations",
                            text: "",
                            class: "text-left",
                            variant: "plain",
                            icon_position: "inline",
                            align: "start",
                            icon_size: "md",
                            icon: "Building2",
                          },
                        },
                      ],
                    },
                  ],
                },
                {
                  node: "29a8e9990",
                  element: COL,
                  data: {},
                  elements: [
                    {
                      node: "46e32da4d",
                      element: PANEL,
                      data: {
                        bg_color: "none",
                        border_color: "none",
                        hoverable: false,
                        focusable: false,
                        backdrop_blur: false,
                        padding: "none",
                        rounded: "none",
                        label: "Workforce Supervision & Team Leadership panel",
                        class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm",
                      },
                      elements: [
                        {
                          node: "0a22c89c2",
                          element: FEATURE_CARD,
                          data: {
                            title: "Workforce Supervision & Team Leadership",
                            text: "",
                            class: "text-left",
                            variant: "plain",
                            icon_position: "inline",
                            align: "start",
                            icon_size: "md",
                            icon: "Users",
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
    },
    {
      node: "234cb7750",
      element: SECTION,
      data: { label: "Culture", class: "py-16 px-4 bg-secondary/25" },
      elements: [
        {
          node: "dbe9a9437",
          element: TEXT_BLOCK,
          data: { class: "text-center mb-10 max-w-3xl mx-auto [&_*]:!text-center [&_p]:!text-lg" },
          elements: [
            {
              node: "2ce604aa0",
              element: DIV,
              data: {
                tag: "div",
                class: "text-primary uppercase tracking-wider text-sm font-semibold mb-2",
                text: "OUR WORKFORCE CULTURE",
              },
            },
            {
              node: "67f1a7009",
              element: HEADING,
              data: {
                text: "A Culture of Professional Excellence",
                class: "mb-4 font-bold",
                level: "h2",
                size: "display",
              },
            },
            {
              node: "6538c953c",
              element: PARAGRAPH,
              data: {
                text: "We believe individual commitment drives collective success. Our workforce culture is grounded in four principles that shape how we work, serve our clients and support one another.",
                class: "text-muted-foreground text-lg mb-4",
              },
            },
          ],
        },
        {
          node: "1f557dfec",
          element: ROW,
          data: { layout: "[25,25,25,25]", spacing: 4, class: "max-w-6xl mx-auto mb-6" },
          elements: [
            {
              node: "fb6bc2771",
              element: COL,
              data: {},
              elements: [
                {
                  node: "06e26e983",
                  element: PANEL,
                  data: {
                    bg_color: "none",
                    border_color: "none",
                    hoverable: false,
                    focusable: false,
                    backdrop_blur: false,
                    padding: "none",
                    rounded: "none",
                    label: "Professionalism & Integrity panel",
                    class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm",
                  },
                  elements: [
                    {
                      node: "8b09f4df2",
                      element: FEATURE_CARD,
                      data: {
                        title: "Professionalism & Integrity",
                        text: "",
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
              node: "9c25cde5c",
              element: COL,
              data: {},
              elements: [
                {
                  node: "529687b7b",
                  element: PANEL,
                  data: {
                    bg_color: "none",
                    border_color: "none",
                    hoverable: false,
                    focusable: false,
                    backdrop_blur: false,
                    padding: "none",
                    rounded: "none",
                    label: "Reliability & Accountability panel",
                    class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm",
                  },
                  elements: [
                    {
                      node: "e1e6fc585",
                      element: FEATURE_CARD,
                      data: {
                        title: "Reliability & Accountability",
                        text: "",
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
              node: "72edd8289",
              element: COL,
              data: {},
              elements: [
                {
                  node: "28bf3d16e",
                  element: PANEL,
                  data: {
                    bg_color: "none",
                    border_color: "none",
                    hoverable: false,
                    focusable: false,
                    backdrop_blur: false,
                    padding: "none",
                    rounded: "none",
                    label: "Teamwork & Respect panel",
                    class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm",
                  },
                  elements: [
                    {
                      node: "02c620d0b",
                      element: FEATURE_CARD,
                      data: {
                        title: "Teamwork & Respect",
                        text: "",
                        class: "text-center",
                        variant: "plain",
                        icon_position: "top",
                        align: "center",
                        icon_size: "md",
                        icon: "Users",
                      },
                    },
                  ],
                },
              ],
            },
            {
              node: "bd863dbcc",
              element: COL,
              data: {},
              elements: [
                {
                  node: "c658050c4",
                  element: PANEL,
                  data: {
                    bg_color: "none",
                    border_color: "none",
                    hoverable: false,
                    focusable: false,
                    backdrop_blur: false,
                    padding: "none",
                    rounded: "none",
                    label: "Safety & Quality panel",
                    class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm",
                  },
                  elements: [
                    {
                      node: "6aff87b12",
                      element: FEATURE_CARD,
                      data: {
                        title: "Safety & Quality",
                        text: "",
                        class: "text-center",
                        variant: "plain",
                        icon_position: "top",
                        align: "center",
                        icon_size: "md",
                        icon: "HardHat",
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
      node: "eed315d3e",
      element: SECTION,
      data: { label: "JoinOurTeam", class: "py-16 px-4 scroll-mt-20", id: "open-positions" },
      elements: [
        {
          node: "d9d5698d4",
          element: TEXT_BLOCK,
          data: { class: "text-center mb-10 max-w-3xl mx-auto [&_*]:!text-center [&_p]:!text-lg" },
          elements: [
            {
              node: "42a30532d",
              element: DIV,
              data: {
                tag: "div",
                class: "text-primary uppercase tracking-wider text-sm font-semibold mb-2",
                text: "JOIN OUR TEAM",
              },
            },
            {
              node: "7ac15a0be",
              element: HEADING,
              data: {
                text: "Take the Next Step with Primstone.",
                class: "mb-4 font-bold",
                level: "h2",
                size: "display",
              },
            },
            {
              node: "d143764dc",
              element: PARAGRAPH,
              data: {
                text: "Explore current job openings or submit your employment interest to be considered for future opportunities aligned with your skills, experience and professional aspirations.",
                class: "text-muted-foreground text-lg mb-4",
              },
            },
            {
              node: "e1b67861f",
              element: ROW,
              data: { layout: "[50,50]", spacing: 4, class: "w-full max-w-xl mx-auto mt-2 gap-4" },
              elements: [
                {
                  node: "2c404cc7a",
                  element: COL,
                  data: {},
                  elements: [
                    {
                      node: "3c3ecf79e",
                      element: LINK,
                      data: {
                        label: "View Open Positions",
                        to: "/careers#open-positions",
                        variant: "primary",
                        class: "inline-block w-full text-center bg-primary text-primary-foreground hover:bg-primary/90 px-6 py-3 rounded-lg font-semibold",
                      },
                    },
                  ],
                },
                {
                  node: "abac3c121",
                  element: COL,
                  data: {},
                  elements: [
                    {
                      node: "0a4ec3f45",
                      element: LINK,
                      data: {
                        label: "Submit Your Employment Interest",
                        to: "/careers#apply",
                        variant: "outline",
                        class: "inline-block w-full text-center border border-primary text-primary hover:bg-primary/10 px-6 py-3 rounded-lg font-semibold",
                      },
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          node: "87cb18838",
          element: DIV,
          data: {
            tag: "div",
            id: "open-positions-list",
            class: "max-w-5xl mx-auto mb-4 scroll-mt-24 text-sm font-semibold uppercase tracking-wider text-primary",
            text: "Open Positions",
          },
        },
        {
          node: "opn7k2slt",
          element: SLOT,
          data: { label: "Openings", name: "openings", class: "max-w-5xl mx-auto" },
        },
      ],
    },
    {
      node: "aeaccecb0",
      element: SECTION,
      data: { label: "Interest", class: "py-16 px-4 bg-secondary/25 scroll-mt-20", id: "apply" },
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
                    value: `## Submit Your Employment Interest

No matching opening right now? Share your skills, experience and availability to be considered for future opportunities aligned with your professional interests.

Your information will be handled in accordance with our [Privacy Notice](/legal/privacy-notice).

*Primstone Workforce Logistics LLC is an equal opportunity employer committed to a professional, respectful and inclusive workplace.*`,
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
                    entity: "Pwl Applicant",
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
  seo: "{\"title\":\"Careers at Primstone Workforce Logistics\",\"description\":\"Build your career with Primstone. Explore career paths, current job openings and submit your employment interest.\"}",
});
