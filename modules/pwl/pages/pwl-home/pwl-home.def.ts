// The entity's definition, written by the Loopar designer.
export default defineEntity({
  name: "Pwl Home",
  module: "pwl",
  enable_history: 0,
  enable_comments: 0,
  share_accept: "",
  doc_structure: [
    {
      node: "81c3ec48b",
      element: BANNER,
      data: {
        class: "bg-gradient-to-b from-[#0d2b20]/85 via-[#0d2b20]/70 to-[#164A36]/60 md:bg-gradient-to-r md:from-[#0d2b20] md:from-30% md:via-[#164A36]/85 md:via-50% md:to-[#164A36]/10 md:to-75%",
        background_image: [
          {
            name: "01_Home_Banner.webp",
            size: 104898,
            type: "image",
            src: "https://res.cloudinary.com/dxwex1ys6/image/upload/v1798480853/loopar/dev/pwl/public/01_Home_Banner_ucpkc6.webp",
            previewSrc: "https://res.cloudinary.com/dxwex1ys6/image/upload/c_fill,w_200,h_200,f_auto,q_auto/v1798480853/loopar/dev/pwl/public/01_Home_Banner_ucpkc6.webp",
          },
        ],
        background_class: "max-md:[&>*]:![background-position:72%_center]",
        background_color: "{\"r\":13,\"g\":43,\"b\":32,\"a\":1}",
        background_blend_mode: "normal",
        background_size: "cover",
        background_position: "right center",
        animation: "drift-right",
        animation_duration: "2500",
        full_height: 1,
      },
      elements: [
        {
          node: "b573c12c4",
          element: DIV,
          data: {
            class: "w-full max-w-6xl mx-auto px-4 py-10 md:py-14 text-white [&_p]:!text-[#F4F5F1] [&_p]:!text-lg md:[@media(max-height:950px)]:!py-6 md:[@media(max-height:950px)]:[&_h1]:!text-5xl md:[@media(max-height:950px)]:[&_h1]:!max-w-[34rem] md:[@media(max-height:950px)]:[&_h1]:!mb-3 md:[@media(max-height:950px)]:[&_p]:!text-base md:[@media(max-height:950px)]:[&_p]:!leading-snug md:[@media(max-height:950px)]:[&_p]:!mb-3",
          },
          elements: [
            {
              node: "cf23efbe9",
              element: ROW,
              data: { layout: "[58,42]", spacing: 4, class: "items-center" },
              elements: [
                {
                  node: "c47b1bdf4",
                  element: COL,
                  data: {},
                  elements: [
                    {
                      node: "57cb8bf77",
                      element: DIV,
                      data: {
                        class: "text-[#A8BDA7] uppercase tracking-wider text-sm font-semibold mb-3",
                        text: "PRIMSTONE WORKFORCE LOGISTICS",
                        animation: "fade-right",
                        animation_duration: "800",
                      },
                    },
                    {
                      node: "1d86da7d7",
                      element: HEADING,
                      data: {
                        text: "Managed Workforce. Operational Excellence. Real-Time Accountability.",
                        class: "mb-4 font-bold !text-white",
                        level: "h1",
                        size: "display",
                        animation: "fade-up",
                        animation_delay: "100",
                        animation_duration: "800",
                      },
                    },
                    {
                      node: "46c9f1755",
                      element: PARAGRAPH,
                      data: {
                        text: "Primstone Workforce Logistics delivers managed workforce and operational solutions that support workforce productivity, service quality and cost-efficient operations.",
                        class: "text-base md:text-lg !text-[#F4F5F1]/85 max-w-3xl mb-6",
                        animation: "fade-up",
                        animation_delay: "400",
                        animation_duration: "800",
                      },
                    },
                    {
                      node: "e5361b430",
                      element: PARAGRAPH,
                      data: {
                        text: "Through dedicated operational teams, on-site management and flexible staffing solutions, we help businesses meet changing demands, maintain service continuity and focus on their core operations.",
                        class: "text-base md:text-lg !text-[#F4F5F1]/85 max-w-3xl mb-6 hidden md:block",
                        animation: "fade-up",
                        animation_delay: "500",
                        animation_duration: "800",
                      },
                    },
                    {
                      node: "9bb3e4df2",
                      element: PARAGRAPH,
                      data: {
                        text: "Our technology-enabled approach provides real-time workforce visibility and measurable performance accountability, giving clients greater insight into service delivery.",
                        class: "text-base md:text-lg !text-[#F4F5F1]/85 max-w-3xl mb-6 hidden md:block",
                        animation: "fade-up",
                        animation_delay: "600",
                        animation_duration: "800",
                      },
                    },
                    {
                      node: "9473197c5",
                      element: ROW,
                      data: {
                        class: "w-full max-w-2xl gap-4",
                        layout: "[50,50]",
                        spacing: 2,
                        animation: "fade-up",
                        animation_delay: "700",
                        animation_duration: "800",
                      },
                      elements: [
                        {
                          node: "5383691be",
                          element: COL,
                          data: { class: "text-center" },
                          elements: [
                            {
                              node: "19e3b0e10",
                              element: LINK,
                              data: {
                                label: "Request a Business Consultation",
                                to: "/contact#business-inquiry",
                                variant: "primary",
                                class: "inline-block w-full text-center bg-[#F4F5F1] !text-[#164A36] hover:bg-white px-6 py-3 rounded-lg font-semibold",
                              },
                            },
                          ],
                        },
                        {
                          node: "2322b23a6",
                          element: COL,
                          data: { class: "text-center" },
                          elements: [
                            {
                              node: "d39578a4d",
                              element: LINK,
                              data: {
                                label: "Explore Our Solutions",
                                to: "/solutions",
                                variant: "ghost",
                                class: "inline-block w-full text-center border border-[#F4F5F1] !text-[#F4F5F1] hover:bg-white/10 px-6 py-3 rounded-lg font-semibold",
                              },
                            },
                          ],
                        },
                      ],
                    },
                  ],
                },
                { node: "8ad695d7b", element: COL, data: { class: "hidden md:block" } },
              ],
            },
          ],
        },
      ],
    },
    {
      node: "3d0c35fb9",
      element: SECTION,
      data: { label: "Models", class: "py-16 px-4" },
      elements: [
        {
          node: "25263a66f",
          element: TEXT_BLOCK,
          data: { class: "text-center mb-10 max-w-3xl mx-auto [&_*]:!text-center [&_p]:!text-lg" },
          elements: [
            {
              node: "29bb8cb47",
              element: DIV,
              data: {
                class: "text-primary uppercase tracking-wider text-sm font-semibold mb-2",
                text: "SERVICE DELIVERY MODELS",
              },
            },
            {
              node: "c7d4e4236",
              element: HEADING,
              data: {
                text: "Two Service Models. One Accountable Partner.",
                class: "mb-4 font-bold",
                level: "h2",
                size: "display",
              },
            },
            {
              node: "b0ed42233",
              element: PARAGRAPH,
              data: {
                text: "Primstone offers two complementary service delivery models designed to align with each client's operational requirements, workforce needs and management structure.",
                class: "text-muted-foreground text-lg mb-4",
              },
            },
          ],
        },
        {
          node: "26d6fbee3",
          element: ROW,
          data: { layout: "[50,50]", spacing: 3, class: "max-w-5xl mx-auto mb-6", vertical_alignment: "stretch" },
          elements: [
            {
              node: "902bba50b",
              element: COL,
              data: { animation: "fade-up", animation_delay: "150" },
              elements: [
                {
                  node: "9c25cbaef",
                  element: PANEL,
                  data: {
                    bg_color: "none",
                    border_color: "none",
                    hoverable: false,
                    focusable: false,
                    backdrop_blur: false,
                    padding: "none",
                    rounded: "none",
                    label: "Managed Workforce & Operational Solutions panel",
                    class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm",
                  },
                  elements: [
                    {
                      node: "1e1b06c05",
                      element: FEATURE_CARD,
                      data: {
                        title: "Managed Workforce & Operational Solutions",
                        text: "Primstone-led teams with on-site supervision, scheduling, daily coordination and performance monitoring, providing a single point of accountability for assigned operations.",
                        class: "text-left",
                        animation_duration: 1000,
                        variant: "plain",
                        icon: "ClipboardCheck",
                        icon_position: "inline",
                        icon_size: "lg",
                        icon_opacity: "soft",
                        align: "start",
                        image_height: "h-64",
                        overlay_intensity: "medium",
                        content_position: "outside",
                        hover_effect: true,
                      },
                    },
                  ],
                },
              ],
            },
            {
              node: "2bc124b3d",
              element: COL,
              data: { animation: "fade-up" },
              elements: [
                {
                  node: "fbea6300e",
                  element: PANEL,
                  data: {
                    bg_color: "none",
                    border_color: "none",
                    hoverable: false,
                    focusable: false,
                    backdrop_blur: false,
                    padding: "none",
                    rounded: "none",
                    label: "Workforce Staffing Solutions panel",
                    class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm",
                  },
                  elements: [
                    {
                      node: "0e0a0b02e",
                      element: FEATURE_CARD,
                      data: {
                        title: "Workforce Staffing Solutions",
                        text: "Qualified personnel for temporary, seasonal, peak-demand and ongoing needs, with daily direction and supervision retained by the client.",
                        class: "text-left",
                        animation_duration: 1000,
                        variant: "plain",
                        icon: "Users",
                        icon_position: "inline",
                        icon_size: "lg",
                        icon_opacity: "soft",
                        align: "start",
                        image_height: "h-64",
                        overlay_intensity: "medium",
                        content_position: "outside",
                        hover_effect: true,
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
      node: "cf9dcf400",
      element: SECTION,
      data: { label: "Services", class: "py-16 px-4 bg-secondary/25" },
      elements: [
        {
          node: "ee02afbb2",
          element: TEXT_BLOCK,
          data: { class: "text-center mb-10 max-w-3xl mx-auto [&_*]:!text-center [&_p]:!text-lg" },
          elements: [
            {
              node: "93d199410",
              element: DIV,
              data: { class: "text-primary uppercase tracking-wider text-sm font-semibold mb-2", text: "OUR SERVICES" },
            },
            {
              node: "335ac4362",
              element: HEADING,
              data: {
                text: "Workforce and Operational Services",
                class: "mb-4 font-bold",
                level: "h2",
                size: "display",
              },
            },
          ],
        },
        {
          node: "608383112",
          element: COLLECTION,
          data: {
            options: "Service",
            featured_only: 1,
            columns: "3",
            page_size: "6",
            card_variant: "overlay",
            detail_path: "/solutions",
            class: "max-w-6xl mx-auto [&>section]:!p-0 [&>section]:!min-h-0",
          },
        },
        {
          node: "113222139",
          element: ROW,
          data: { class: "w-full max-w-xs mx-auto mt-6 gap-4 justify-center", layout: "[100]", spacing: 2 },
          elements: [
            {
              node: "77c12e42b",
              element: COL,
              data: { class: "text-center" },
              elements: [
                {
                  node: "0e290e61c",
                  element: LINK,
                  data: {
                    label: "View All Solutions",
                    to: "/solutions",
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
    {
      node: "17d0ae280",
      element: SECTION,
      data: { label: "BusinessValue", class: "py-16 px-4" },
      elements: [
        {
          node: "1b7f75c9b",
          element: TEXT_BLOCK,
          data: { class: "text-center mb-10 max-w-3xl mx-auto [&_*]:!text-center [&_p]:!text-lg" },
          elements: [
            {
              node: "d1eca749b",
              element: DIV,
              data: {
                class: "text-primary uppercase tracking-wider text-sm font-semibold mb-2",
                text: "BUSINESS VALUE",
              },
            },
            {
              node: "69bc17357",
              element: HEADING,
              data: {
                text: "Addressing Critical Operational Priorities",
                class: "mb-4 font-bold",
                level: "h2",
                size: "display",
              },
            },
            {
              node: "9346029de",
              element: PARAGRAPH,
              data: {
                text: "Effective workforce management extends beyond staffing coverage. Primstone aligns workforce resources and service delivery with the operational and financial priorities that drive business performance.",
                class: "text-muted-foreground text-lg mb-4",
              },
            },
          ],
        },
        {
          node: "f6af69671",
          element: DIV,
          data: { class: "w-full space-y-4 mb-6" },
          elements: [
            {
              node: "4c1b4dd8e",
              element: ROW,
              data: { layout: "[33,33,33]", spacing: 3, class: "max-w-6xl mx-auto", vertical_alignment: "stretch" },
              elements: [
                {
                  node: "456484696",
                  element: COL,
                  data: { animation: "fade-up" },
                  elements: [
                    {
                      node: "6398adf52",
                      element: PANEL,
                      data: {
                        bg_color: "none",
                        border_color: "none",
                        hoverable: false,
                        focusable: false,
                        backdrop_blur: false,
                        padding: "none",
                        rounded: "none",
                        label: "Workforce Productivity panel",
                        class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm",
                      },
                      elements: [
                        {
                          node: "3606c65ec",
                          element: FEATURE_CARD,
                          data: {
                            title: "Workforce Productivity",
                            text: "Align labor resources with workload requirements and productivity expectations to support efficient workforce utilization.",
                            class: "text-left",
                            animation_duration: 1000,
                            variant: "elevated",
                            icon: "Gauge",
                            icon_position: "wrap",
                            icon_size: "md",
                            icon_opacity: "soft",
                            align: "start",
                            image_height: "h-64",
                            overlay_intensity: "medium",
                            content_position: "outside",
                            hover_effect: true,
                          },
                        },
                      ],
                    },
                  ],
                },
                {
                  node: "e3ab49e00",
                  element: COL,
                  data: { animation: "fade-up", animation_delay: "150" },
                  elements: [
                    {
                      node: "2dbadfd94",
                      element: PANEL,
                      data: {
                        bg_color: "none",
                        border_color: "none",
                        hoverable: false,
                        focusable: false,
                        backdrop_blur: false,
                        padding: "none",
                        rounded: "none",
                        label: "Operating Cost Efficiency panel",
                        class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm",
                      },
                      elements: [
                        {
                          node: "77fef79cb",
                          element: FEATURE_CARD,
                          data: {
                            title: "Operating Cost Efficiency",
                            text: "Support disciplined labor spending through demand-based workforce deployment and structured resource planning.",
                            class: "text-left",
                            animation_duration: 1000,
                            variant: "elevated",
                            icon: "PiggyBank",
                            icon_position: "wrap",
                            icon_size: "md",
                            icon_opacity: "soft",
                            align: "start",
                            image_height: "h-64",
                            overlay_intensity: "medium",
                            content_position: "outside",
                            hover_effect: true,
                          },
                        },
                      ],
                    },
                  ],
                },
                {
                  node: "f333191c4",
                  element: COL,
                  data: { animation: "fade-up", animation_delay: "300" },
                  elements: [
                    {
                      node: "f4918d794",
                      element: PANEL,
                      data: {
                        bg_color: "none",
                        border_color: "none",
                        hoverable: false,
                        focusable: false,
                        backdrop_blur: false,
                        padding: "none",
                        rounded: "none",
                        label: "Management Efficiency panel",
                        class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm",
                      },
                      elements: [
                        {
                          node: "619193236",
                          element: FEATURE_CARD,
                          data: {
                            title: "Management Efficiency",
                            text: "Reduce day-to-day supervisory demands through managed operational teams, allowing client leadership to focus on core business priorities.",
                            class: "text-left",
                            animation_duration: 1000,
                            variant: "elevated",
                            icon: "Briefcase",
                            icon_position: "wrap",
                            icon_size: "md",
                            icon_opacity: "soft",
                            align: "start",
                            image_height: "h-64",
                            overlay_intensity: "medium",
                            content_position: "outside",
                            hover_effect: true,
                          },
                        },
                      ],
                    },
                  ],
                },
              ],
            },
            {
              node: "556b118b7",
              element: ROW,
              data: { layout: "[33,33,33]", spacing: 3, class: "max-w-6xl mx-auto", vertical_alignment: "stretch" },
              elements: [
                {
                  node: "ff9ced24f",
                  element: COL,
                  data: { animation: "fade-up" },
                  elements: [
                    {
                      node: "79144b49e",
                      element: PANEL,
                      data: {
                        bg_color: "none",
                        border_color: "none",
                        hoverable: false,
                        focusable: false,
                        backdrop_blur: false,
                        padding: "none",
                        rounded: "none",
                        label: "Service Quality & Reliability panel",
                        class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm",
                      },
                      elements: [
                        {
                          node: "9a14192b8",
                          element: FEATURE_CARD,
                          data: {
                            title: "Service Quality & Reliability",
                            text: "Reinforce client-defined service standards through workforce preparation, consistent execution and quality oversight.",
                            class: "text-left",
                            animation_duration: 1000,
                            variant: "elevated",
                            icon: "BadgeCheck",
                            icon_position: "inline",
                            icon_size: "lg",
                            icon_opacity: "soft",
                            align: "start",
                            image_height: "h-64",
                            overlay_intensity: "medium",
                            content_position: "outside",
                            hover_effect: true,
                          },
                        },
                      ],
                    },
                  ],
                },
                {
                  node: "2c653b6d5",
                  element: COL,
                  data: { animation: "fade-up", animation_delay: "150" },
                  elements: [
                    {
                      node: "3d03e1d4b",
                      element: PANEL,
                      data: {
                        bg_color: "none",
                        border_color: "none",
                        hoverable: false,
                        focusable: false,
                        backdrop_blur: false,
                        padding: "none",
                        rounded: "none",
                        label: "Operational Scalability panel",
                        class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm",
                      },
                      elements: [
                        {
                          node: "ad91af280",
                          element: FEATURE_CARD,
                          data: {
                            title: "Operational Scalability",
                            text: "Adapt workforce capacity to seasonal fluctuations, changing business volumes and operational expansion.",
                            class: "text-left",
                            animation_duration: 1000,
                            variant: "elevated",
                            icon: "TrendingUp",
                            icon_position: "inline",
                            icon_size: "lg",
                            icon_opacity: "soft",
                            align: "start",
                            image_height: "h-64",
                            overlay_intensity: "medium",
                            content_position: "outside",
                            hover_effect: true,
                          },
                        },
                      ],
                    },
                  ],
                },
                {
                  node: "6c5bc2f81",
                  element: COL,
                  data: { animation: "fade-up", animation_delay: "300" },
                  elements: [
                    {
                      node: "fa3b58037",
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
                          node: "ab5adacaa",
                          element: FEATURE_CARD,
                          data: {
                            title: "Performance Accountability",
                            text: "Establish measurable expectations and transparent reporting to support informed decisions and continuous improvement.",
                            class: "text-left",
                            animation_duration: 1000,
                            variant: "elevated",
                            icon: "ChartColumn",
                            icon_position: "inline",
                            icon_size: "lg",
                            icon_opacity: "soft",
                            align: "start",
                            image_height: "h-64",
                            overlay_intensity: "medium",
                            content_position: "outside",
                            hover_effect: true,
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
      node: "51e00b76d",
      element: SECTION,
      data: { label: "Approach", class: "py-16 px-4 bg-secondary/25" },
      elements: [
        {
          node: "43c4d6e57",
          element: TEXT_BLOCK,
          data: { class: "text-center mb-10 max-w-3xl mx-auto [&_*]:!text-center [&_p]:!text-lg" },
          elements: [
            {
              node: "f0d67d02c",
              element: DIV,
              data: { class: "text-primary uppercase tracking-wider text-sm font-semibold mb-2", text: "HOW WE WORK" },
            },
            {
              node: "9ca76524c",
              element: HEADING,
              data: { text: "The Primstone Approach", class: "mb-4 font-bold", level: "h2", size: "display" },
            },
            {
              node: "a045a17bc",
              element: PARAGRAPH,
              data: {
                text: "A structured service delivery framework that establishes clear expectations, supports an organized transition and aligns execution with client-defined performance objectives.",
                class: "text-muted-foreground text-lg mb-4",
              },
            },
          ],
        },
        {
          node: "8ac732775",
          element: STEPS,
          data: {
            items: `Assess & Design | Evaluate operational requirements, workforce demand, service standards and performance objectives to define the appropriate service model and scope of engagement.
Mobilize & Prepare | Coordinate recruitment, workforce screening, onboarding, training and deployment in accordance with client requirements and implementation timelines.
Manage & Execute | Deliver services according to the agreed scope, with defined responsibilities, established operating procedures and on-site supervision under our managed-service model.
Measure & Improve | Monitor agreed performance indicators, review service delivery with client leadership and identify opportunities for continuous improvement.`,
            variant: "arrows",
            class: "max-w-6xl mx-auto",
            animation: "fade-up",
          },
        },
      ],
    },
    {
      node: "4c88c5995",
      element: SECTION,
      data: { label: "Dashboard", class: "py-16 px-4" },
      elements: [
        {
          node: "b60e0ac20",
          element: TEXT_BLOCK,
          data: { class: "text-center max-w-3xl mx-auto [&_*]:!text-center [&_p]:!text-lg" },
          elements: [
            {
              node: "d93821c32",
              element: ICON,
              data: { icon: "ChartColumn", class: "text-primary mx-auto mb-3 w-10 h-10" },
            },
            {
              node: "a8a6d9f60",
              element: DIV,
              data: {
                class: "text-primary uppercase tracking-wider text-sm font-semibold mb-2",
                text: "CLIENT DASHBOARD",
              },
            },
            {
              node: "8149e3ce4",
              element: HEADING,
              data: {
                text: "Real-Time Workforce Visibility & Performance Insights",
                class: "mb-4 font-bold",
                level: "h2",
                size: "display",
              },
            },
            {
              node: "fd16a4da5",
              element: PARAGRAPH,
              data: {
                text: "Primstone's secure client dashboard provides real-time access to workforce attendance, staffing coverage, operational activity and key performance indicators aligned with client-defined service requirements.",
                class: "text-muted-foreground text-lg mb-4",
              },
            },
            {
              node: "b50f63fb8",
              element: PARAGRAPH,
              data: {
                text: "Available across both service delivery models, the platform enables clients to monitor workforce deployment, evaluate performance against agreed expectations and identify emerging operational needs.",
                class: "text-muted-foreground text-lg mb-4",
              },
            },
            {
              node: "edda14a2d",
              element: PARAGRAPH,
              data: {
                text: "By integrating GPS-enabled attendance tracking and performance reporting, Primstone provides the transparency necessary to support effective workforce oversight and informed business decisions.",
                class: "text-muted-foreground text-lg mb-4",
              },
            },
          ],
        },
        {
          node: "58901d317",
          element: ROW,
          data: { class: "w-full max-w-xs mx-auto mt-6 gap-4 justify-center", layout: "[100]", spacing: 2 },
          elements: [
            {
              node: "ed95dc5a3",
              element: COL,
              data: { class: "text-center" },
              elements: [
                {
                  node: "3555fe4b0",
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
    {
      node: "2bdda5f07",
      element: SECTION,
      data: { label: "Industries", class: "py-16 px-4 bg-secondary/25" },
      elements: [
        {
          node: "89a139780",
          element: TEXT_BLOCK,
          data: { class: "text-center mb-10 max-w-3xl mx-auto [&_*]:!text-center [&_p]:!text-lg" },
          elements: [
            {
              node: "40702cceb",
              element: DIV,
              data: { class: "text-primary uppercase tracking-wider text-sm font-semibold mb-2", text: "INDUSTRIES" },
            },
            {
              node: "3e1101c16",
              element: HEADING,
              data: { text: "Industries We Support", class: "mb-4 font-bold", level: "h2", size: "display" },
            },
            {
              node: "df0dbaf5a",
              element: PARAGRAPH,
              data: {
                text: "Primstone delivers industry-focused workforce and operational solutions aligned with the distinct service requirements, operating environments and performance standards of each market we serve.",
                class: "text-muted-foreground text-lg mb-4",
              },
            },
          ],
        },
        {
          node: "861494247",
          element: ROW,
          data: { layout: "[33,33,33]", spacing: 3, class: "max-w-5xl mx-auto mb-6", vertical_alignment: "stretch" },
          elements: [
            {
              node: "36509833a",
              element: COL,
              data: { animation: "fade-up" },
              elements: [
                {
                  node: "1dcaef332",
                  element: FEATURE_CARD,
                  data: {
                    title: "Fleet & Automotive Operations",
                    variant: "elevated",
                    content_position: "overlay",
                    image_height: "h-64",
                    overlay_intensity: "strong",
                    hover_effect: 1,
                    align: "start",
                    background_image: [
                      {
                        name: "08_Industry_Fleet.webp",
                        size: 196710,
                        type: "image",
                        src: "https://res.cloudinary.com/dxwex1ys6/image/upload/v1798480854/loopar/dev/pwl/public/08_Industry_Fleet_zq7rup.webp",
                        previewSrc: "https://res.cloudinary.com/dxwex1ys6/image/upload/c_fill,w_200,h_200,f_auto,q_auto/v1798480854/loopar/dev/pwl/public/08_Industry_Fleet_zq7rup.webp",
                      },
                    ],
                    class: "h-full",
                    text: "Supporting vehicle rental, fleet management and automotive operations through efficient vehicle turnaround, fleet readiness and consistent preparation standards.",
                  },
                },
              ],
            },
            {
              node: "e78beb818",
              element: COL,
              data: { animation: "fade-up", animation_delay: "150" },
              elements: [
                {
                  node: "a5bd94e21",
                  element: FEATURE_CARD,
                  data: {
                    title: "Transportation & Logistics",
                    variant: "elevated",
                    content_position: "overlay",
                    image_height: "h-64",
                    overlay_intensity: "strong",
                    hover_effect: 1,
                    align: "start",
                    background_image: [
                      {
                        name: "09_Industry_Transport.webp",
                        size: 204724,
                        type: "image",
                        src: "https://res.cloudinary.com/dxwex1ys6/image/upload/v1798480855/loopar/dev/pwl/public/09_Industry_Transport_btu3id.webp",
                        previewSrc: "https://res.cloudinary.com/dxwex1ys6/image/upload/c_fill,w_200,h_200,f_auto,q_auto/v1798480855/loopar/dev/pwl/public/09_Industry_Transport_btu3id.webp",
                      },
                    ],
                    class: "h-full",
                    text: "Supporting transportation, distribution and logistics operations through coordinated workforce deployment, operational throughput and capacity management.",
                  },
                },
              ],
            },
            {
              node: "573d8c3c1",
              element: COL,
              data: { animation: "fade-up", animation_delay: "300" },
              elements: [
                {
                  node: "6cc3340dc",
                  element: FEATURE_CARD,
                  data: {
                    title: "Aviation-Related Operations",
                    variant: "elevated",
                    content_position: "overlay",
                    image_height: "h-64",
                    overlay_intensity: "strong",
                    hover_effect: 1,
                    align: "start",
                    background_image: [
                      {
                        name: "10_Industry_Aviation.webp",
                        size: 138552,
                        type: "image",
                        src: "https://res.cloudinary.com/dxwex1ys6/image/upload/v1798480855/loopar/dev/pwl/public/10_Industry_Aviation_tflkt9.webp",
                        previewSrc: "https://res.cloudinary.com/dxwex1ys6/image/upload/c_fill,w_200,h_200,f_auto,q_auto/v1798480855/loopar/dev/pwl/public/10_Industry_Aviation_tflkt9.webp",
                      },
                    ],
                    class: "h-full",
                    text: "Supporting airport-based businesses and aviation service providers with workforce solutions aligned with time-sensitive operations, site requirements and service continuity.",
                  },
                },
              ],
            },
          ],
        },
        {
          node: "fec6e910e",
          element: ROW,
          data: { layout: "[33,33,33]", spacing: 3, class: "max-w-5xl mx-auto mb-6", vertical_alignment: "stretch" },
          elements: [
            {
              node: "26fcfe407",
              element: COL,
              data: { animation: "fade-up", animation_delay: "300" },
              elements: [
                {
                  node: "efe4ed0ba",
                  element: FEATURE_CARD,
                  data: {
                    title: "Facilities & Site Services",
                    variant: "elevated",
                    content_position: "overlay",
                    image_height: "h-64",
                    overlay_intensity: "strong",
                    hover_effect: 1,
                    align: "start",
                    background_image: [
                      {
                        name: "11_Industry_Facilities.webp",
                        size: 164846,
                        type: "image",
                        src: "https://res.cloudinary.com/dxwex1ys6/image/upload/v1798480855/loopar/dev/pwl/public/11_Industry_Facilities_vm9lzz.webp",
                        previewSrc: "https://res.cloudinary.com/dxwex1ys6/image/upload/c_fill,w_200,h_200,f_auto,q_auto/v1798480855/loopar/dev/pwl/public/11_Industry_Facilities_vm9lzz.webp",
                      },
                    ],
                    class: "h-full",
                    text: "Supporting commercial facilities and operating sites through workforce coordination, site readiness and consistent execution of daily service requirements.",
                  },
                },
              ],
            },
            {
              node: "5f5dd5823",
              element: COL,
              data: { animation: "fade-up" },
              elements: [
                {
                  node: "eea64baa5",
                  element: FEATURE_CARD,
                  data: {
                    title: "Hospitality & Customer Service",
                    variant: "elevated",
                    content_position: "overlay",
                    image_height: "h-64",
                    overlay_intensity: "strong",
                    hover_effect: 1,
                    align: "start",
                    background_image: [
                      {
                        name: "12_Industry_Hospitality.webp",
                        size: 142052,
                        type: "image",
                        src: "https://res.cloudinary.com/dxwex1ys6/image/upload/v1798480855/loopar/dev/pwl/public/12_Industry_Hospitality_ajw4bv.webp",
                        previewSrc: "https://res.cloudinary.com/dxwex1ys6/image/upload/c_fill,w_200,h_200,f_auto,q_auto/v1798480855/loopar/dev/pwl/public/12_Industry_Hospitality_ajw4bv.webp",
                      },
                    ],
                    class: "h-full",
                    text: "Supporting guest-facing and customer service operations through responsive workforce deployment, service consistency and client-defined experience standards.",
                  },
                },
              ],
            },
            {
              node: "14d3ec241",
              element: COL,
              data: { animation: "fade-up", animation_delay: "150" },
              elements: [
                {
                  node: "4b73d2188",
                  element: FEATURE_CARD,
                  data: {
                    title: "Retail Operations",
                    variant: "elevated",
                    content_position: "overlay",
                    image_height: "h-64",
                    overlay_intensity: "strong",
                    hover_effect: 1,
                    align: "start",
                    background_image: [
                      {
                        name: "13_Industry_Retail.webp",
                        size: 130676,
                        type: "image",
                        src: "https://res.cloudinary.com/dxwex1ys6/image/upload/v1798480855/loopar/dev/pwl/public/13_Industry_Retail_uvhv6a.webp",
                        previewSrc: "https://res.cloudinary.com/dxwex1ys6/image/upload/c_fill,w_200,h_200,f_auto,q_auto/v1798480855/loopar/dev/pwl/public/13_Industry_Retail_uvhv6a.webp",
                      },
                    ],
                    class: "h-full",
                    text: "Supporting retail businesses through scalable workforce coverage, seasonal capacity and reliable execution of customer-facing and operational activities.",
                  },
                },
              ],
            },
          ],
        },
        {
          node: "f5051b8f8",
          element: DIV,
          data: { class: "max-w-3xl mx-auto mt-6 [&_p]:!text-center [&_p]:!text-lg" },
          elements: [
            {
              node: "cc37d99cf",
              element: PARAGRAPH,
              data: {
                text: "Our service delivery models are structured to meet the demands of diverse commercial environments, with the flexibility to support evolving business requirements and long-term operational objectives.",
                class: "text-muted-foreground",
              },
            },
          ],
        },
        {
          node: "5748d02f8",
          element: ROW,
          data: { class: "w-full max-w-xs mx-auto mt-6 gap-4 justify-center", layout: "[100]", spacing: 2 },
          elements: [
            {
              node: "a026a776b",
              element: COL,
              data: { class: "text-center" },
              elements: [
                {
                  node: "71cecedef",
                  element: LINK,
                  data: {
                    label: "Explore Our Industries",
                    to: "/industries",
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
    {
      node: "7e3214db7",
      element: SECTION,
      data: { label: "Leadership", class: "py-16 px-4" },
      elements: [
        {
          node: "df4df7bf7",
          element: TEXT_BLOCK,
          data: { class: "text-center mb-10 max-w-3xl mx-auto [&_*]:!text-center [&_p]:!text-lg" },
          elements: [
            {
              node: "ed69e06bb",
              element: DIV,
              data: { class: "text-primary uppercase tracking-wider text-sm font-semibold mb-2", text: "LEADERSHIP" },
            },
            {
              node: "26843aff4",
              element: HEADING,
              data: { text: "Leadership & Business Direction", class: "mb-4 font-bold", level: "h2", size: "display" },
            },
            {
              node: "a6ad98c8f",
              element: PARAGRAPH,
              data: {
                text: "Primstone Workforce Logistics is led by an executive team with professional experience in strategic business management, operational leadership, workforce management and organizational performance.",
                class: "text-muted-foreground text-lg mb-4",
              },
            },
            {
              node: "b607f05e3",
              element: PARAGRAPH,
              data: {
                text: "Under the leadership of Mercedes Grullon Colon, Chief Executive Officer, and Haile M. Hernandez, President, Primstone combines strategic direction, disciplined execution and performance-driven management to deliver workforce and operational solutions aligned with clients' business objectives.",
                class: "text-muted-foreground text-lg mb-4",
              },
            },
            {
              node: "da7f1a52d",
              element: PARAGRAPH,
              data: {
                text: "As a woman-owned and minority-owned business, Primstone's leadership philosophy is grounded in operational excellence, business integrity, measurable accountability and long-term commercial value.",
                class: "text-muted-foreground text-lg mb-4",
              },
            },
            {
              node: "5d4a785dd",
              element: DIV,
              data: { class: "font-semibold mt-6", text: "Mercedes Grullon Colon — Chief Executive Officer" },
            },
            {
              node: "a765d3238",
              element: DIV,
              data: { class: "font-semibold mt-1", text: "Haile M. Hernandez — President" },
            },
          ],
        },
        {
          node: "0088c2028",
          element: ROW,
          data: { class: "w-full max-w-xs mx-auto gap-4 justify-center", layout: "[100]", spacing: 2 },
          elements: [
            {
              node: "c66452bfd",
              element: COL,
              data: { class: "text-center" },
              elements: [
                {
                  node: "1aa750e1a",
                  element: LINK,
                  data: {
                    label: "Meet Our Leadership",
                    to: "/about-us#leadership",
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
    {
      node: "f6ade4663",
      element: SECTION,
      data: { label: "FinalCta", class: "py-20 px-4" },
      elements: [
        {
          node: "e7c3bd0e9",
          element: PANEL,
          data: {
            label: "FinalPanel",
            class: "max-w-6xl mx-auto rounded-2xl shadow-xl p-10 md:p-14 bg-[#164A36] text-white [&_p]:!text-[#F4F5F1] [&_p]:!text-lg",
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
              node: "b056d512b",
              element: ROW,
              data: { layout: "[60,40]", spacing: 4, class: "items-center" },
              elements: [
                {
                  node: "f15769448",
                  element: COL,
                  data: {},
                  elements: [
                    {
                      node: "9d84d84af",
                      element: HEADING,
                      data: {
                        text: "Your Partner in Workforce & Operational Performance",
                        class: "mb-4 font-bold !text-white",
                        level: "h2",
                        size: "display",
                      },
                    },
                    {
                      node: "bf677b6b3",
                      element: PARAGRAPH,
                      data: {
                        text: "Align your workforce strategy and operational requirements with Primstone's managed workforce and operational solutions to support productivity, service excellence and long-term business performance.",
                        class: "text-lg mb-6 text-primary-foreground/90",
                      },
                    },
                  ],
                },
                {
                  node: "361d66cb9",
                  element: COL,
                  data: { class: "md:pl-6" },
                  elements: [
                    {
                      node: "5061e8726",
                      element: LINK,
                      data: {
                        label: "Request a Business Consultation",
                        to: "/contact#business-inquiry",
                        variant: "secondary",
                        class: "inline-block w-full h-auto !whitespace-normal text-center bg-background text-primary hover:bg-background/90 px-6 py-3 rounded-lg font-semibold",
                      },
                    },
                    {
                      node: "14c96e252",
                      element: LINK,
                      data: {
                        label: "Download Our Corporate Capability Statement",
                        to: "/capability-statement",
                        variant: "ghost",
                        class: "inline-block w-full h-auto !whitespace-normal text-center border border-white/60 !text-white hover:bg-white/10 px-6 py-3 rounded-lg font-semibold mt-3",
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
      node: "8b23b0d8e",
      element: SECTION,
      data: { label: "Foundation", class: "py-16 px-4 bg-secondary/25" },
      elements: [
        {
          node: "231e5eff4",
          element: TEXT_BLOCK,
          data: { class: "text-center max-w-3xl mx-auto [&_*]:!text-center [&_p]:!text-lg" },
          elements: [
            {
              node: "2ae2966b5",
              element: ICON,
              data: { icon: "HeartHandshake", class: "text-primary mx-auto mb-3 w-10 h-10" },
            },
            {
              node: "6c9627c50",
              element: DIV,
              data: {
                class: "text-primary uppercase tracking-wider text-sm font-semibold mb-2",
                text: "OUR FOUNDATION",
              },
            },
            {
              node: "9ce749da5",
              element: HEADING,
              data: {
                text: "Faith in Our Foundation. Excellence in Our Execution.",
                class: "mb-4 font-bold",
                level: "h2",
                size: "display",
              },
            },
            {
              node: "448a3ce86",
              element: PARAGRAPH,
              data: {
                text: "Grounded in faith, integrity, respect and responsibility, Primstone upholds these principles through ethical business practices, professional excellence and accountability in every commercial relationship.",
                class: "text-muted-foreground text-lg",
              },
            },
          ],
        },
      ],
    },
  ],
  seo: "{\"title\":\"Managed Workforce & Operational Solutions | Primstone\",\"description\":\"Primstone Workforce Logistics delivers managed workforce and operational solutions that support workforce productivity, service quality and cost-efficient operations.\"}",
  __version__: 17,
  __ENTITY__: "Page Builder",
});
