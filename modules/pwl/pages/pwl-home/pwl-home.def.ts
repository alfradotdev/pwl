// The entity's definition, written by the Loopar designer. Loopar runs the
// definition below; what comes before it is types only.
export default defineEntity({
  name: "Pwl Home",
  module: "pwl",
  enable_history: "0",
  enable_comments: "0",
  doc_structure: [
    {
      node: "81c3ec48b",
      element: BANNER,
      data: {
        text: "Managed Workforce. Operational Excellence. Real-Time Accountability.",
        class: "min-h-[70vh] bg-gradient-to-r from-[#0d2b20] via-[#0d2b20] to-[#164A36] md:from-30% md:via-[#164A36]/85 md:via-50% md:to-[#164A36]/10 md:to-75%",
        full_height: 0,
        background_image: [
          {
            name: "hero-office.jpg",
            type: "image",
            src: "https://images.pexels.com/photos/10375970/pexels-photo-10375970.jpeg?auto=compress&cs=tinysrgb&w=1920",
          },
        ],
        background_position: "right -10vw top 25%",
        background_color: "{\"r\":13,\"g\":43,\"b\":32,\"a\":1}",
        background_blend_mode: "normal",
        animation: "drift-left",
        animation_duration: "2500",
        animation_delay: "0",
      },
      elements: [
        {
          node: "b573c12c4",
          element: DIV,
          data: {
            class: "w-full max-w-6xl mx-auto px-4 py-10 md:py-14 text-white [&_p]:!text-[#F4F5F1] [&_p]:!text-lg",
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
                        tag: "div",
                        class: "text-[#A8BDA7] uppercase tracking-wider text-sm font-semibold mb-3",
                        text: "PRIMSTONE WORKFORCE LOGISTICS",
                        animation: "fade-right",
                        animation_delay: "0",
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
                      node: "0ee6d1898",
                      element: DIV,
                      data: {
                        tag: "div",
                        class: "text-xl md:text-2xl font-medium !text-[#F4F5F1] max-w-3xl mb-4",
                        text: "Flexible Staffing. Managed Teams. Operational Accountability.",
                        animation: "fade-up",
                        animation_delay: "250",
                        animation_duration: "800",
                      },
                    },
                    {
                      node: "46c9f1755",
                      element: PARAGRAPH,
                      data: {
                        text: "Primstone helps businesses across industries stay staffed, organized, and ready for what comes next. We provide flexible workforce staffing and managed operational teams that support the people and daily work behind your business.",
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
                        text: "Need additional people for your existing team? We help you fill gaps and respond to changing demand. Want a partner to manage the team? Primstone coordinates scheduling, on-site supervision, and day-to-day performance.",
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
                        text: "From individual assignments to complete operational teams, we bring practical support, clear communication, and performance visibility to the work that matters.",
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
                                to: "/contact",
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
                {
                  node: "8ad695d7b",
                  element: COL,
                  data: { class: "mt-8 md:mt-0" },
                  elements: [
                    {
                      node: "43cc79198",
                      element: IMAGE,
                      data: {
                        class: "md:hidden rounded-b-2xl [mask-image:linear-gradient(to_bottom,transparent,black_40%)]",
                        background_image: [
                          {
                            name: "hero-office-mobile.jpg",
                            type: "image",
                            src: "https://images.pexels.com/photos/10375970/pexels-photo-10375970.jpeg?auto=compress&cs=tinysrgb&w=900",
                          },
                        ],
                        aspect_ratio: "4:3",
                        background_position: "68% 30%",
                        alt: "Business professional at her desk",
                        animation: "zoom-in",
                        animation_delay: "500",
                        animation_duration: "1000",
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
                tag: "div",
                class: "text-primary uppercase tracking-wider text-sm font-semibold mb-2",
                text: "TWO WAYS TO WORK WITH US",
              },
            },
            {
              node: "c7d4e4236",
              element: HEADING,
              data: {
                text: "Flexible Staffing. Managed Teams. One Partner.",
                class: "mb-4 font-bold",
                level: "h2",
                size: "display",
              },
            },
            {
              node: "b0ed42233",
              element: PARAGRAPH,
              data: {
                text: "Every business has different workforce demands. Choose the support that works for you: additional personnel directed by your team, or a dedicated operational team coordinated and supervised by Primstone.",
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
              node: "2bc124b3d",
              element: COL,
              data: { animation: "fade-up", animation_delay: "0" },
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
                        icon: "Users",
                        text: "Need extra hands to keep your business moving? Primstone provides flexible staffing to fill workforce gaps, cover busy periods, and support daily operations. You stay in charge of day-to-day direction and supervision.",
                        class: "text-left",
                        variant: "plain",
                        align: "start",
                        icon_size: "md",
                        title: "Workforce Staffing Solutions",
                      },
                    },
                  ],
                },
              ],
            },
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
                        icon: "ClipboardCheck",
                        text: "Need a partner to manage an operational team? Primstone brings together scheduling, on-site supervision, daily coordination, performance monitoring, and reporting—giving you clearer visibility and less day-to-day team coordination to manage.",
                        class: "text-left",
                        variant: "plain",
                        align: "start",
                        icon_size: "md",
                        title: "Managed Workforce & Operational Solutions",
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
              data: {
                tag: "div",
                class: "text-primary uppercase tracking-wider text-sm font-semibold mb-2",
                text: "OUR SERVICES",
              },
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
      data: { label: "Challenges", class: "py-16 px-4" },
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
                tag: "div",
                class: "text-primary uppercase tracking-wider text-sm font-semibold mb-2",
                text: "WHERE WE HELP",
              },
            },
            {
              node: "69bc17357",
              element: HEADING,
              data: {
                text: "Operational Challenges We Help Address",
                class: "mb-4 font-bold",
                level: "h2",
                size: "display",
              },
            },
            {
              node: "9346029de",
              element: PARAGRAPH,
              data: {
                text: "When staffing gaps, shifting schedules, or busy operations put pressure on your team, Primstone provides the people and practical management support to help you respond.",
                class: "text-muted-foreground text-lg mb-4",
              },
            },
          ],
        },
        {
          node: "4c1b4dd8e",
          element: ROW,
          data: { layout: "[33,33,33]", spacing: 3, class: "max-w-6xl mx-auto mb-6", vertical_alignment: "stretch" },
          elements: [
            {
              node: "456484696",
              element: COL,
              data: { animation: "fade-up", animation_delay: "0" },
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
                    label: "Workforce Coverage panel",
                    class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm",
                  },
                  elements: [
                    {
                      node: "3606c65ec",
                      element: FEATURE_CARD,
                      data: {
                        icon: "Users",
                        text: "Keep shifts covered and respond to changing workforce demands.",
                        class: "text-left",
                        variant: "plain",
                        align: "start",
                        icon_size: "md",
                        title: "Workforce Coverage",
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
                    label: "Operational Supervision panel",
                    class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm",
                  },
                  elements: [
                    {
                      node: "77fef79cb",
                      element: FEATURE_CARD,
                      data: {
                        icon: "UserCheck",
                        text: "Give managed teams clear direction, on-site supervision, and daily coordination.",
                        class: "text-left",
                        variant: "plain",
                        align: "start",
                        icon_size: "md",
                        title: "Operational Supervision",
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
                    label: "Daily Operations panel",
                    class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm",
                  },
                  elements: [
                    {
                      node: "619193236",
                      element: FEATURE_CARD,
                      data: {
                        icon: "ListChecks",
                        text: "Help essential tasks and assignments stay on schedule during busy periods.",
                        class: "text-left",
                        variant: "plain",
                        align: "start",
                        icon_size: "md",
                        title: "Daily Operations",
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
          data: { layout: "[33,33,33]", spacing: 3, class: "max-w-6xl mx-auto mb-6", vertical_alignment: "stretch" },
          elements: [
            {
              node: "ff9ced24f",
              element: COL,
              data: { animation: "fade-up", animation_delay: "0" },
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
                    label: "Scheduling & Coordination panel",
                    class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm",
                  },
                  elements: [
                    {
                      node: "9a14192b8",
                      element: FEATURE_CARD,
                      data: {
                        icon: "CalendarClock",
                        text: "Coordinate schedules, assignments, and timely updates across teams.",
                        class: "text-left",
                        variant: "plain",
                        align: "start",
                        icon_size: "md",
                        title: "Scheduling & Coordination",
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
                    label: "Administrative Workload panel",
                    class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm",
                  },
                  elements: [
                    {
                      node: "ad91af280",
                      element: FEATURE_CARD,
                      data: {
                        icon: "FileText",
                        text: "Stay on top of documentation, customer requests, and recurring office tasks.",
                        class: "text-left",
                        variant: "plain",
                        align: "start",
                        icon_size: "md",
                        title: "Administrative Workload",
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
                    label: "Performance Visibility panel",
                    class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm",
                  },
                  elements: [
                    {
                      node: "ab5adacaa",
                      element: FEATURE_CARD,
                      data: {
                        icon: "ChartColumn",
                        text: "See workforce activity and performance updates through clear reporting and secure dashboard access.",
                        class: "text-left",
                        variant: "plain",
                        align: "start",
                        icon_size: "md",
                        title: "Performance Visibility",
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
              data: {
                tag: "div",
                class: "text-primary uppercase tracking-wider text-sm font-semibold mb-2",
                text: "HOW WE WORK",
              },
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
                text: "A clear path from understanding your needs to preparing teams, managing work, and reviewing results.",
                class: "text-muted-foreground text-lg mb-4",
              },
            },
          ],
        },
        {
          node: "8ac732775",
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
                tag: "div",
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
                text: "Know what is happening across your workforce. Primstone’s secure client dashboard gives you convenient access to staffing coverage, workforce activity, and the key performance indicators (KPIs) that matter to your operation.",
                class: "text-muted-foreground text-lg mb-4",
              },
            },
            {
              node: "22c8c3e7d",
              element: DIV,
              data: {
                tag: "div",
                class: "text-xl font-semibold mt-2 mb-3",
                text: "Greater visibility. Better coordination. Stronger accountability.",
              },
            },
            {
              node: "b50f63fb8",
              element: PARAGRAPH,
              data: {
                text: "Whether you use staffing support or Primstone-managed teams, stay informed with a clear view of workforce activity and operational performance—so you can spot needs and make decisions with confidence.",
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
              data: {
                tag: "div",
                class: "text-primary uppercase tracking-wider text-sm font-semibold mb-2",
                text: "INDUSTRIES",
              },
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
                text: "Every industry faces its own staffing pressures and operational demands. Primstone offers flexible staffing and managed workforce solutions that help businesses stay covered, coordinated, and ready to serve.",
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
              data: { animation: "fade-up", animation_delay: "0" },
              elements: [
                {
                  node: "1dcaef332",
                  element: FEATURE_CARD,
                  data: {
                    title: "Fleet & Automotive Operations",
                    text: "",
                    variant: "elevated",
                    content_position: "overlay",
                    image_height: "h-64",
                    overlay_intensity: "strong",
                    hover_effect: 1,
                    align: "start",
                    background_image: [
                      {
                        name: "lot.jpg",
                        type: "image",
                        src: "https://images.unsplash.com/photo-1593280405106-e438ebe93f5b?auto=format&fit=crop&w=1200&q=80",
                      },
                    ],
                    class: "h-full",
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
                    text: "",
                    variant: "elevated",
                    content_position: "overlay",
                    image_height: "h-64",
                    overlay_intensity: "strong",
                    hover_effect: 1,
                    align: "start",
                    background_image: [
                      {
                        name: "truck.jpg",
                        type: "image",
                        src: "https://images.unsplash.com/photo-1571989928541-674d0cf46c4a?auto=format&fit=crop&w=1200&q=80",
                      },
                    ],
                    class: "h-full",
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
                    text: "",
                    variant: "elevated",
                    content_position: "overlay",
                    image_height: "h-64",
                    overlay_intensity: "strong",
                    hover_effect: 1,
                    align: "start",
                    background_image: [
                      {
                        name: "airport.jpg",
                        type: "image",
                        src: "https://images.unsplash.com/photo-1713763169644-aa6c4d221d72?auto=format&fit=crop&w=1200&q=80",
                      },
                    ],
                    class: "h-full",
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
              node: "5f5dd5823",
              element: COL,
              data: { animation: "fade-up", animation_delay: "0" },
              elements: [
                {
                  node: "eea64baa5",
                  element: FEATURE_CARD,
                  data: {
                    title: "Hospitality & Customer Service",
                    text: "",
                    variant: "elevated",
                    content_position: "overlay",
                    image_height: "h-64",
                    overlay_intensity: "strong",
                    hover_effect: 1,
                    align: "start",
                    background_image: [
                      {
                        name: "reception.jpg",
                        type: "image",
                        src: "https://images.unsplash.com/photo-1660557989695-14fac79c086d?auto=format&fit=crop&w=1200&q=80",
                      },
                    ],
                    class: "h-full",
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
                    text: "",
                    variant: "elevated",
                    content_position: "overlay",
                    image_height: "h-64",
                    overlay_intensity: "strong",
                    hover_effect: 1,
                    align: "start",
                    background_image: [
                      {
                        name: "retail.jpg",
                        type: "image",
                        src: "https://images.unsplash.com/photo-1604719312566-8912e9227c6a?auto=format&fit=crop&w=1200&q=80",
                      },
                    ],
                    class: "h-full",
                  },
                },
              ],
            },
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
                    text: "",
                    variant: "elevated",
                    content_position: "overlay",
                    image_height: "h-64",
                    overlay_intensity: "strong",
                    hover_effect: 1,
                    align: "start",
                    background_image: [
                      {
                        name: "lobby.jpg",
                        type: "image",
                        src: "https://images.unsplash.com/photo-1686100510540-4c29a46de6e9?auto=format&fit=crop&w=1200&q=80",
                      },
                    ],
                    class: "h-full",
                  },
                },
              ],
            },
          ],
        },
        {
          node: "f5051b8f8",
          element: DIV,
          data: { class: "max-w-3xl mx-auto mt-6 [&_p]:!text-center [&_p]:italic [&_p]:!text-sm" },
          elements: [
            {
              node: "cc37d99cf",
              element: PARAGRAPH,
              data: {
                text: "Before accepting an engagement, we review the work involved, the qualifications it calls for, and our operational capacity.",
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
              data: {
                tag: "div",
                class: "text-primary uppercase tracking-wider text-sm font-semibold mb-2",
                text: "LEADERSHIP",
              },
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
                text: "Primstone Workforce Logistics is led by Mercedes Grullon Colon, Chief Executive Officer, and Haile M. Hernandez, President.",
                class: "text-muted-foreground text-lg mb-4",
              },
            },
            {
              node: "b607f05e3",
              element: PARAGRAPH,
              data: {
                text: "Together, they are building a workforce and operational services company focused on practical solutions, responsive partnerships, and lasting client relationships.",
                class: "text-muted-foreground text-lg mb-4",
              },
            },
            {
              node: "da7f1a52d",
              element: PARAGRAPH,
              data: {
                text: "Primstone is a woman-owned and minority-owned business.",
                class: "text-muted-foreground text-lg mb-4",
              },
            },
            {
              node: "5d4a785dd",
              element: DIV,
              data: {
                tag: "div",
                class: "font-semibold mt-6",
                text: "Mercedes Grullon Colon — Chief Executive Officer",
              },
            },
            {
              node: "a765d3238",
              element: DIV,
              data: { tag: "div", class: "font-semibold mt-1", text: "Haile M. Hernandez — President" },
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
                    to: "/about-us",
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
                        text: "Let’s Discuss Your Workforce & Operational Needs",
                        class: "mb-4 font-bold !text-white",
                        level: "h2",
                        size: "display",
                      },
                    },
                    {
                      node: "bf677b6b3",
                      element: PARAGRAPH,
                      data: {
                        text: "Need more staffing support—or a partner to manage a dedicated operational team?",
                        class: "text-lg mb-6 text-primary-foreground/90",
                      },
                    },
                    {
                      node: "498ec88f7",
                      element: PARAGRAPH,
                      data: {
                        text: "Tell Primstone what your business is working toward. Whether you are responding to a busy season, strengthening day-to-day coverage, or looking for hands-on team management, we will help you explore a practical solution that fits your operation.",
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
                        to: "/contact",
                        variant: "secondary",
                        class: "inline-block w-full text-center bg-background text-primary hover:bg-background/90 px-6 py-3 rounded-lg font-semibold",
                      },
                    },
                    {
                      node: "14c96e252",
                      element: LINK,
                      data: {
                        label: "Download Our Corporate Capability Statement",
                        to: "/capability-statement",
                        variant: "ghost",
                        class: "inline-block w-full text-center border border-white/60 !text-white hover:bg-white/10 px-6 py-3 rounded-lg font-semibold mt-3",
                      },
                    },
                    {
                      node: "4e4f2fd7e",
                      element: MARKDOWN,
                      data: {
                        label: "CtaPhones",
                        class: "mt-5 [&_a]:!text-white [&_a]:font-semibold [&_strong]:!text-[#A8BDA7] [&_p]:!text-base",
                        value: `**Prefer to talk? Call us**

Mercedes Grullon Colon: [(978) 601-8880](tel\\:+19786018880)  
Haile M. Hernandez: [(774) 339-1498](tel\\:+17743391498)`,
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
                tag: "div",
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
                text: "Integrity, responsibility, respect, and faith guide our leadership and the way we approach professional relationships.",
                class: "text-muted-foreground text-lg",
              },
            },
          ],
        },
      ],
    },
  ],
  __ENTITY__: "Page Builder",
  seo: "{\"title\":\"Workforce Staffing & Managed Operations | Primstone\",\"description\":\"Primstone helps businesses across industries stay staffed and organized with flexible workforce staffing and managed operational teams.\"}",
});
