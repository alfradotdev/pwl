// The entity's definition, written by the Loopar designer.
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
        text: "Industry-Focused Workforce & Operational Solutions",
        class: "bg-gradient-to-b from-[#0d2b20]/85 via-[#0d2b20]/70 to-[#164A36]/60 md:bg-gradient-to-r md:from-[#0d2b20] md:from-30% md:via-[#164A36]/85 md:via-50% md:to-[#164A36]/10 md:to-75%",
        background_image: [
          {
            name: "09_Industry_Transport.webp",
            size: 204724,
            type: "image",
            src: "https://res.cloudinary.com/dxwex1ys6/image/upload/v1798480855/loopar/dev/pwl/public/09_Industry_Transport_btu3id.webp",
            previewSrc: "https://res.cloudinary.com/dxwex1ys6/image/upload/c_fill,w_200,h_200,f_auto,q_auto/v1798480855/loopar/dev/pwl/public/09_Industry_Transport_btu3id.webp",
          },
        ],
        background_class: "-scale-x-100 max-md:[&>*]:![background-position:35%_center]",
        background_color: "{\"r\":13,\"g\":43,\"b\":32,\"a\":1}",
        background_blend_mode: "normal",
        background_size: "cover",
        background_position: "center 20%",
        animation: "drift-left",
        animation_duration: "2500",
        full_height: 1,
      },
      elements: [
        {
          node: "8f429ec8c",
          element: DIV,
          data: {
            class: "w-full max-w-6xl mx-auto px-4 py-10 md:py-14 text-white [&_p]:!text-[#F4F5F1] [&_p]:!text-lg md:[@media(max-height:950px)]:!py-6 md:[@media(max-height:950px)]:[&_h1]:!text-5xl md:[@media(max-height:950px)]:[&_h1]:!mb-3 md:[@media(max-height:950px)]:[&_p]:!text-base md:[@media(max-height:950px)]:[&_p]:!leading-snug md:[@media(max-height:950px)]:[&_p]:!mb-3",
          },
          elements: [
            {
              node: "0329fdf34",
              element: ROW,
              data: { layout: "[58,42]", spacing: 4, class: "items-center" },
              elements: [
                {
                  node: "76a517b2d",
                  element: COL,
                  data: {},
                  elements: [
                    {
                      node: "b63175057",
                      element: DIV,
                      data: {
                        tag: "div",
                        class: "text-[#A8BDA7] uppercase tracking-wider text-sm font-semibold mb-3",
                        text: "INDUSTRIES",
                        animation: "fade-right",
                        animation_duration: "800",
                      },
                    },
                    {
                      node: "5fdead457",
                      element: HEADING,
                      data: {
                        text: "Industry-Focused Workforce & Operational Solutions",
                        class: "mb-4 font-bold !text-white",
                        level: "h1",
                        size: "display",
                        animation: "fade-up",
                        animation_delay: "100",
                        animation_duration: "800",
                      },
                    },
                    {
                      node: "1a3bea07a",
                      element: DIV,
                      data: {
                        tag: "div",
                        class: "text-xl md:text-2xl font-medium !text-[#F4F5F1] mb-4",
                        text: "Industry-Aligned Solutions. Operational Excellence. Measurable Performance.",
                        animation: "fade-up",
                        animation_delay: "200",
                        animation_duration: "800",
                      },
                    },
                    {
                      node: "9677c72fa",
                      element: PARAGRAPH,
                      data: {
                        text: "Every industry operates within a distinct business environment, with specific workforce demands, service standards and performance expectations. Primstone Workforce Logistics aligns workforce resources and operational execution with these requirements to support productivity, cost efficiency and sustained business performance.",
                        class: "text-base md:text-lg !text-[#F4F5F1]/85 mb-6",
                        animation: "fade-up",
                        animation_delay: "300",
                        animation_duration: "800",
                      },
                    },
                    {
                      node: "f0ec477e1",
                      element: PARAGRAPH,
                      data: {
                        text: "Through our Managed Workforce & Operational Solutions and Workforce Staffing Solutions, we support critical business functions across fleet and automotive operations, transportation and logistics, aviation, facilities, hospitality and retail.",
                        class: "text-base md:text-lg !text-[#F4F5F1]/85 mb-6",
                        animation: "fade-up",
                        animation_delay: "400",
                        animation_duration: "800",
                      },
                    },
                    {
                      node: "1b34b902c",
                      element: PARAGRAPH,
                      data: {
                        text: "By combining industry-aligned service delivery, scalable workforce deployment and real-time performance visibility, Primstone helps clients optimize labor utilization, maintain service quality, strengthen operational continuity and focus on their core business priorities.",
                        class: "text-base md:text-lg !text-[#F4F5F1]/85 mb-6",
                        animation: "fade-up",
                        animation_delay: "500",
                        animation_duration: "800",
                      },
                    },
                  ],
                },
                { node: "d5d047dd0", element: COL, data: { class: "hidden md:block" } },
              ],
            },
          ],
        },
      ],
    },
    {
      node: "426581b53",
      element: SECTION,
      data: { label: "IndustryNav", class: "py-8 px-4 border-b border-border" },
      elements: [
        {
          node: "3295f118c",
          element: TEXT_BLOCK,
          data: { class: "text-center max-w-5xl mx-auto [&_*]:!text-center" },
          elements: [
            {
              node: "c84b5d4f4",
              element: HEADING,
              data: { text: "Explore Our Industries", class: "mb-4 font-bold", level: "h2", size: "xl" },
            },
            {
              node: "779237b59",
              element: MARKDOWN,
              data: {
                label: "IndustryNav",
                class: "[&_p]:!text-base [&_a]:text-primary [&_a]:font-semibold [&_a]:no-underline hover:[&_a]:underline",
                value: "[Fleet & Automotive](/industries#fleet-automotive) &nbsp;•&nbsp; [Transportation & Logistics](/industries#transportation-logistics) &nbsp;•&nbsp; [Aviation](/industries#aviation) &nbsp;•&nbsp; [Facilities & Site Services](/industries#facilities-site-services) &nbsp;•&nbsp; [Hospitality & Customer Service](/industries#hospitality-customer-service) &nbsp;•&nbsp; [Retail Operations](/industries#retail-operations)",
              },
            },
          ],
        },
      ],
    },
    {
      node: "e02c9d8da",
      element: SECTION,
      data: {
        label: "Fleet & Automotive Operations",
        class: "py-14 px-4 scroll-mt-20 bg-secondary/25",
        id: "fleet-automotive",
      },
      elements: [
        {
          node: "c1cc0c75e",
          element: ROW,
          data: { layout: "[55,45]", spacing: 4, class: "max-w-6xl mx-auto mb-8 items-center" },
          elements: [
            {
              node: "319dc3c64",
              element: COL,
              data: {},
              elements: [
                { node: "4a7e52b18", element: ICON, data: { icon: "Car", class: "text-primary mb-3 w-8 h-8" } },
                {
                  node: "0a882d92b",
                  element: HEADING,
                  data: { text: "Fleet & Automotive Operations", class: "mb-2 font-bold", level: "h2", size: "2xl" },
                },
                {
                  node: "153da9dcc",
                  element: DIV,
                  data: {
                    tag: "div",
                    class: "text-lg md:text-xl font-semibold mb-4 text-primary",
                    text: "Fleet Readiness. Efficient Turnaround. Operational Excellence.",
                  },
                },
                {
                  node: "b7412d88f",
                  element: PARAGRAPH,
                  data: {
                    text: "Fleet availability, vehicle turnaround and service consistency are critical drivers of business performance across vehicle rental, fleet management and automotive operations.",
                    class: "text-muted-foreground mb-3",
                  },
                },
                {
                  node: "b43caaa43",
                  element: PARAGRAPH,
                  data: {
                    text: "Primstone delivers managed operational teams and flexible workforce solutions that integrate vehicle preparation, fleet coordination and daily operational execution. By aligning workforce resources with vehicle volumes and business demand, we help clients improve fleet availability, optimize labor utilization and maintain consistent vehicle readiness standards.",
                    class: "text-muted-foreground mb-3",
                  },
                },
              ],
            },
            {
              node: "c70fb9d68",
              element: COL,
              data: {},
              elements: [
                {
                  node: "15ebfa853",
                  element: IMAGE,
                  data: {
                    class: "rounded-xl shadow-md",
                    background_image: [
                      {
                        name: "08_Industry_Fleet.webp",
                        size: 196710,
                        type: "image",
                        src: "https://res.cloudinary.com/dxwex1ys6/image/upload/v1798480854/loopar/dev/pwl/public/08_Industry_Fleet_zq7rup.webp",
                        previewSrc: "https://res.cloudinary.com/dxwex1ys6/image/upload/c_fill,w_200,h_200,f_auto,q_auto/v1798480854/loopar/dev/pwl/public/08_Industry_Fleet_zq7rup.webp",
                      },
                    ],
                    aspect_ratio: "4:3",
                    alt: "Fleet & Automotive Operations",
                  },
                },
              ],
            },
          ],
        },
        {
          node: "ee17020da",
          element: DIV,
          data: { tag: "div", class: "w-full max-w-6xl mx-auto mb-6" },
          elements: [
            {
              node: "591b68ad2",
              element: ACCORDION,
              data: { class: "bg-card" },
              elements: [
                {
                  node: "caaaf53ee",
                  element: ACCORDION_ITEM,
                  data: { title: "Core Service Capabilities", class: "rounded-xl [&>summary]:text-sm [&>summary]:font-semibold [&>summary]:uppercase [&>summary]:tracking-wider [&>summary]:text-primary" },
                  elements: [
                    {
                      node: "3d3830527",
                      element: MARKDOWN,
                      data: {
                        label: "List",
                        class: "[&_ul]:grid [&_ul]:sm:grid-cols-2 [&_ul]:lg:grid-cols-3 [&_ul]:gap-x-6 [&_ul]:gap-y-2 [&_ul]:list-disc [&_ul]:pl-5 [&_li]:text-muted-foreground",
                        value: `* Vehicle cleaning and preparation
* Vehicle staging and repositioning
* Vehicle readiness and inspection coordination
* Fleet turnaround and workflow management
* Workforce scheduling and deployment
* Service quality and performance monitoring`,
                      },
                    },
                  ],
                },
                {
                  node: "4b0530a29",
                  element: ACCORDION_ITEM,
                  data: { title: "Delivering Measurable Business Value", class: "rounded-xl [&>summary]:text-sm [&>summary]:font-semibold [&>summary]:uppercase [&>summary]:tracking-wider [&>summary]:text-primary" },
                  elements: [
                    {
                      node: "06d193b01",
                      element: ROW,
                      data: { layout: "[25,25,25,25]", spacing: 4, class: "w-full" },
                      elements: [
                        {
                          node: "de5cc53ed",
                          element: COL,
                          data: {},
                          elements: [
                            {
                              node: "29aa8cbe8",
                              element: PANEL,
                              data: {
                                bg_color: "none",
                                border_color: "none",
                                hoverable: false,
                                focusable: false,
                                backdrop_blur: false,
                                padding: "none",
                                rounded: "none",
                                label: "Fleet Availability & Turnaround panel",
                                class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm",
                              },
                              elements: [
                                {
                                  node: "d72022ccd",
                                  element: FEATURE_CARD,
                                  data: {
                                    title: "Fleet Availability & Turnaround",
                                    text: "Support vehicle readiness, efficient turnaround and revenue-generating fleet availability.",
                                    class: "text-center",
                                    variant: "plain",
                                    icon_position: "top",
                                    align: "center",
                                    icon_size: "md",
                                    icon: "Car",
                                  },
                                },
                              ],
                            },
                          ],
                        },
                        {
                          node: "9f10d39e0",
                          element: COL,
                          data: {},
                          elements: [
                            {
                              node: "eb148e4ce",
                              element: PANEL,
                              data: {
                                bg_color: "none",
                                border_color: "none",
                                hoverable: false,
                                focusable: false,
                                backdrop_blur: false,
                                padding: "none",
                                rounded: "none",
                                label: "Labor Productivity & Cost Efficiency panel",
                                class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm",
                              },
                              elements: [
                                {
                                  node: "40eca6302",
                                  element: FEATURE_CARD,
                                  data: {
                                    title: "Labor Productivity & Cost Efficiency",
                                    text: "Align workforce deployment with vehicle volumes and operational demand.",
                                    class: "text-center",
                                    variant: "plain",
                                    icon_position: "top",
                                    align: "center",
                                    icon_size: "md",
                                    icon: "Gauge",
                                  },
                                },
                              ],
                            },
                          ],
                        },
                        {
                          node: "d48b759f7",
                          element: COL,
                          data: {},
                          elements: [
                            {
                              node: "85c6bf111",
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
                                  node: "b3aa83df4",
                                  element: FEATURE_CARD,
                                  data: {
                                    title: "Service Quality & Reliability",
                                    text: "Maintain consistent vehicle preparation and client-defined readiness standards.",
                                    class: "text-center",
                                    variant: "plain",
                                    icon_position: "top",
                                    align: "center",
                                    icon_size: "md",
                                    icon: "BadgeCheck",
                                  },
                                },
                              ],
                            },
                          ],
                        },
                        {
                          node: "62ba3ad8a",
                          element: COL,
                          data: {},
                          elements: [
                            {
                              node: "fe285e503",
                              element: PANEL,
                              data: {
                                bg_color: "none",
                                border_color: "none",
                                hoverable: false,
                                focusable: false,
                                backdrop_blur: false,
                                padding: "none",
                                rounded: "none",
                                label: "Operational Visibility & Accountability panel",
                                class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm",
                              },
                              elements: [
                                {
                                  node: "d106a6538",
                                  element: FEATURE_CARD,
                                  data: {
                                    title: "Operational Visibility & Accountability",
                                    text: "Monitor agreed performance indicators through real-time workforce visibility and structured reporting.",
                                    class: "text-center",
                                    variant: "plain",
                                    icon_position: "top",
                                    align: "center",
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
              ],
            },
          ],
        },
        {
          node: "d27d54a18",
          element: DIV,
          data: { tag: "div", class: "max-w-6xl mx-auto" },
          elements: [
            {
              node: "8204bb515",
              element: LINK,
              data: {
                label: "Explore Related Solutions →",
                to: "/solutions",
                variant: "ghost",
                class: "inline-block !bg-transparent !text-primary font-semibold hover:underline !px-0",
              },
            },
          ],
        },
      ],
    },
    {
      node: "5fb91b273",
      element: SECTION,
      data: {
        label: "Transportation & Logistics",
        class: "py-14 px-4 scroll-mt-20",
        id: "transportation-logistics",
      },
      elements: [
        {
          node: "b6708f529",
          element: ROW,
          data: { layout: "[55,45]", spacing: 4, class: "max-w-6xl mx-auto mb-8 items-center" },
          elements: [
            {
              node: "a3877a4c1",
              element: COL,
              data: {},
              elements: [
                { node: "479b0926e", element: ICON, data: { icon: "Truck", class: "text-primary mb-3 w-8 h-8" } },
                {
                  node: "82dd3bed8",
                  element: HEADING,
                  data: { text: "Transportation & Logistics", class: "mb-2 font-bold", level: "h2", size: "2xl" },
                },
                {
                  node: "ad53c4be1",
                  element: DIV,
                  data: {
                    tag: "div",
                    class: "text-lg md:text-xl font-semibold mb-4 text-primary",
                    text: "Operational Throughput. Resource Efficiency. Reliable Execution.",
                  },
                },
                {
                  node: "03a435390",
                  element: PARAGRAPH,
                  data: {
                    text: "Transportation, logistics, warehousing and distribution operations depend on coordinated workflows, efficient labor utilization and timely service execution to maintain operational performance and meet changing business demands.",
                    class: "text-muted-foreground mb-3",
                  },
                },
                {
                  node: "8174ea2d4",
                  element: PARAGRAPH,
                  data: {
                    text: "Primstone delivers managed operational teams and flexible workforce solutions that integrate dispatch coordination, fulfillment support, workforce deployment and daily workflow management. By aligning labor resources with operational volumes and service requirements, we help clients strengthen operational throughput, improve cost efficiency and maintain reliable service delivery.",
                    class: "text-muted-foreground mb-3",
                  },
                },
              ],
            },
            {
              node: "d251d2f18",
              element: COL,
              data: {},
              elements: [
                {
                  node: "a2b7d0d6e",
                  element: IMAGE,
                  data: {
                    class: "rounded-xl shadow-md",
                    background_image: [
                      {
                        name: "09_Industry_Transport.webp",
                        size: 204724,
                        type: "image",
                        src: "https://res.cloudinary.com/dxwex1ys6/image/upload/v1798480855/loopar/dev/pwl/public/09_Industry_Transport_btu3id.webp",
                        previewSrc: "https://res.cloudinary.com/dxwex1ys6/image/upload/c_fill,w_200,h_200,f_auto,q_auto/v1798480855/loopar/dev/pwl/public/09_Industry_Transport_btu3id.webp",
                      },
                    ],
                    aspect_ratio: "4:3",
                    alt: "Transportation & Logistics",
                  },
                },
              ],
            },
          ],
        },
        {
          node: "6a1944e55",
          element: DIV,
          data: { tag: "div", class: "w-full max-w-6xl mx-auto mb-6" },
          elements: [
            {
              node: "8e820bb4b",
              element: ACCORDION,
              data: { class: "bg-card" },
              elements: [
                {
                  node: "297d574b1",
                  element: ACCORDION_ITEM,
                  data: { title: "Core Service Capabilities", class: "rounded-xl [&>summary]:text-sm [&>summary]:font-semibold [&>summary]:uppercase [&>summary]:tracking-wider [&>summary]:text-primary" },
                  elements: [
                    {
                      node: "65f7c2896",
                      element: MARKDOWN,
                      data: {
                        label: "List",
                        class: "[&_ul]:grid [&_ul]:sm:grid-cols-2 [&_ul]:lg:grid-cols-3 [&_ul]:gap-x-6 [&_ul]:gap-y-2 [&_ul]:list-disc [&_ul]:pl-5 [&_li]:text-muted-foreground",
                        value: `* Dispatch coordination and operational communication
* Warehousing, distribution and fulfillment support
* Workforce scheduling and resource allocation
* Workload coordination and workflow management
* Scalable workforce deployment
* Operational activity and performance monitoring`,
                      },
                    },
                  ],
                },
                {
                  node: "7ea6d93de",
                  element: ACCORDION_ITEM,
                  data: { title: "Delivering Measurable Business Value", class: "rounded-xl [&>summary]:text-sm [&>summary]:font-semibold [&>summary]:uppercase [&>summary]:tracking-wider [&>summary]:text-primary" },
                  elements: [
                    {
                      node: "2a058055b",
                      element: ROW,
                      data: { layout: "[25,25,25,25]", spacing: 4, class: "w-full" },
                      elements: [
                        {
                          node: "1791f6136",
                          element: COL,
                          data: {},
                          elements: [
                            {
                              node: "f72cb98aa",
                              element: PANEL,
                              data: {
                                bg_color: "none",
                                border_color: "none",
                                hoverable: false,
                                focusable: false,
                                backdrop_blur: false,
                                padding: "none",
                                rounded: "none",
                                label: "Operational Throughput panel",
                                class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm",
                              },
                              elements: [
                                {
                                  node: "9bccb3340",
                                  element: FEATURE_CARD,
                                  data: {
                                    title: "Operational Throughput",
                                    text: "Support efficient workflow execution and timely movement of goods through coordinated workforce deployment.",
                                    class: "text-center",
                                    variant: "plain",
                                    icon_position: "top",
                                    align: "center",
                                    icon_size: "md",
                                    icon: "Truck",
                                  },
                                },
                              ],
                            },
                          ],
                        },
                        {
                          node: "db9a87ca5",
                          element: COL,
                          data: {},
                          elements: [
                            {
                              node: "91ae2f006",
                              element: PANEL,
                              data: {
                                bg_color: "none",
                                border_color: "none",
                                hoverable: false,
                                focusable: false,
                                backdrop_blur: false,
                                padding: "none",
                                rounded: "none",
                                label: "Labor Productivity & Cost Efficiency panel",
                                class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm",
                              },
                              elements: [
                                {
                                  node: "fc1cb52b0",
                                  element: FEATURE_CARD,
                                  data: {
                                    title: "Labor Productivity & Cost Efficiency",
                                    text: "Align workforce capacity with workload volumes and operational requirements.",
                                    class: "text-center",
                                    variant: "plain",
                                    icon_position: "top",
                                    align: "center",
                                    icon_size: "md",
                                    icon: "Gauge",
                                  },
                                },
                              ],
                            },
                          ],
                        },
                        {
                          node: "adfc8e1c3",
                          element: COL,
                          data: {},
                          elements: [
                            {
                              node: "5332d56f9",
                              element: PANEL,
                              data: {
                                bg_color: "none",
                                border_color: "none",
                                hoverable: false,
                                focusable: false,
                                backdrop_blur: false,
                                padding: "none",
                                rounded: "none",
                                label: "Scalability & Service Continuity panel",
                                class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm",
                              },
                              elements: [
                                {
                                  node: "02f739031",
                                  element: FEATURE_CARD,
                                  data: {
                                    title: "Scalability & Service Continuity",
                                    text: "Adapt workforce resources to seasonal fluctuations, peak demand and changing operational volumes.",
                                    class: "text-center",
                                    variant: "plain",
                                    icon_position: "top",
                                    align: "center",
                                    icon_size: "md",
                                    icon: "TrendingUp",
                                  },
                                },
                              ],
                            },
                          ],
                        },
                        {
                          node: "f8e6063b5",
                          element: COL,
                          data: {},
                          elements: [
                            {
                              node: "16130cbb9",
                              element: PANEL,
                              data: {
                                bg_color: "none",
                                border_color: "none",
                                hoverable: false,
                                focusable: false,
                                backdrop_blur: false,
                                padding: "none",
                                rounded: "none",
                                label: "Performance Visibility & Accountability panel",
                                class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm",
                              },
                              elements: [
                                {
                                  node: "f0ceb3bdc",
                                  element: FEATURE_CARD,
                                  data: {
                                    title: "Performance Visibility & Accountability",
                                    text: "Monitor workforce activity and agreed performance indicators through real-time visibility and structured reporting.",
                                    class: "text-center",
                                    variant: "plain",
                                    icon_position: "top",
                                    align: "center",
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
              ],
            },
          ],
        },
        {
          node: "136a0365d",
          element: DIV,
          data: { tag: "div", class: "max-w-6xl mx-auto" },
          elements: [
            {
              node: "16cf43df8",
              element: LINK,
              data: {
                label: "Explore Related Solutions →",
                to: "/solutions",
                variant: "ghost",
                class: "inline-block !bg-transparent !text-primary font-semibold hover:underline !px-0",
              },
            },
          ],
        },
      ],
    },
    {
      node: "f05602112",
      element: SECTION,
      data: {
        label: "Aviation-Related Operations",
        class: "py-14 px-4 scroll-mt-20 bg-secondary/25",
        id: "aviation",
      },
      elements: [
        {
          node: "49c6aae9d",
          element: ROW,
          data: { layout: "[55,45]", spacing: 4, class: "max-w-6xl mx-auto mb-8 items-center" },
          elements: [
            {
              node: "757647dff",
              element: COL,
              data: {},
              elements: [
                { node: "803d986d5", element: ICON, data: { icon: "Plane", class: "text-primary mb-3 w-8 h-8" } },
                {
                  node: "8e9bc9dca",
                  element: HEADING,
                  data: { text: "Aviation-Related Operations", class: "mb-2 font-bold", level: "h2", size: "2xl" },
                },
                {
                  node: "0f1f9b81b",
                  element: DIV,
                  data: {
                    tag: "div",
                    class: "text-lg md:text-xl font-semibold mb-4 text-primary",
                    text: "Time-Sensitive Execution. Service Reliability. Operational Continuity.",
                  },
                },
                {
                  node: "5def06247",
                  element: PARAGRAPH,
                  data: {
                    text: "Airport and aviation-related businesses operate in dynamic, time-sensitive environments where workforce reliability, coordinated service delivery and consistent operating standards are essential to business performance and the passenger experience.",
                    class: "text-muted-foreground mb-3",
                  },
                },
                {
                  node: "e16b02501",
                  element: PARAGRAPH,
                  data: {
                    text: "Primstone delivers managed operational teams and flexible workforce solutions that support airport-based businesses, aviation service providers and concessionaires. By aligning workforce deployment, operational coordination and performance oversight with client-defined service requirements and applicable safety and site-access standards, we help clients strengthen operational efficiency, maintain service continuity and deliver consistent customer experiences.",
                    class: "text-muted-foreground mb-3",
                  },
                },
              ],
            },
            {
              node: "bf4962113",
              element: COL,
              data: {},
              elements: [
                {
                  node: "db09f0b89",
                  element: IMAGE,
                  data: {
                    class: "rounded-xl shadow-md",
                    background_image: [
                      {
                        name: "10_Industry_Aviation.webp",
                        size: 138552,
                        type: "image",
                        src: "https://res.cloudinary.com/dxwex1ys6/image/upload/v1798480855/loopar/dev/pwl/public/10_Industry_Aviation_tflkt9.webp",
                        previewSrc: "https://res.cloudinary.com/dxwex1ys6/image/upload/c_fill,w_200,h_200,f_auto,q_auto/v1798480855/loopar/dev/pwl/public/10_Industry_Aviation_tflkt9.webp",
                      },
                    ],
                    aspect_ratio: "4:3",
                    alt: "Aviation-Related Operations",
                  },
                },
              ],
            },
          ],
        },
        {
          node: "4840a8ba3",
          element: DIV,
          data: { tag: "div", class: "w-full max-w-6xl mx-auto mb-6" },
          elements: [
            {
              node: "54d3904f1",
              element: ACCORDION,
              data: { class: "bg-card" },
              elements: [
                {
                  node: "3631e8671",
                  element: ACCORDION_ITEM,
                  data: { title: "Core Service Capabilities", class: "rounded-xl [&>summary]:text-sm [&>summary]:font-semibold [&>summary]:uppercase [&>summary]:tracking-wider [&>summary]:text-primary" },
                  elements: [
                    {
                      node: "f7fec8338",
                      element: MARKDOWN,
                      data: {
                        label: "List",
                        class: "[&_ul]:grid [&_ul]:sm:grid-cols-2 [&_ul]:lg:grid-cols-3 [&_ul]:gap-x-6 [&_ul]:gap-y-2 [&_ul]:list-disc [&_ul]:pl-5 [&_li]:text-muted-foreground",
                        value: `* Passenger-facing and customer service support
* Ground-side operational coordination
* Airport concession and commercial operations support
* Workforce scheduling and coverage management
* Site readiness and daily workflow coordination
* Service quality and performance monitoring`,
                      },
                    },
                  ],
                },
                {
                  node: "5fcef90d4",
                  element: ACCORDION_ITEM,
                  data: { title: "Delivering Measurable Business Value", class: "rounded-xl [&>summary]:text-sm [&>summary]:font-semibold [&>summary]:uppercase [&>summary]:tracking-wider [&>summary]:text-primary" },
                  elements: [
                    {
                      node: "a24ad510a",
                      element: ROW,
                      data: { layout: "[25,25,25,25]", spacing: 4, class: "w-full" },
                      elements: [
                        {
                          node: "9d3ff99ae",
                          element: COL,
                          data: {},
                          elements: [
                            {
                              node: "12fd8466e",
                              element: PANEL,
                              data: {
                                bg_color: "none",
                                border_color: "none",
                                hoverable: false,
                                focusable: false,
                                backdrop_blur: false,
                                padding: "none",
                                rounded: "none",
                                label: "Operational Continuity & Reliability panel",
                                class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm",
                              },
                              elements: [
                                {
                                  node: "d736ad3b4",
                                  element: FEATURE_CARD,
                                  data: {
                                    title: "Operational Continuity & Reliability",
                                    text: "Support time-sensitive service delivery through coordinated workforce deployment and dependable operational coverage.",
                                    class: "text-center",
                                    variant: "plain",
                                    icon_position: "top",
                                    align: "center",
                                    icon_size: "md",
                                    icon: "Clock",
                                  },
                                },
                              ],
                            },
                          ],
                        },
                        {
                          node: "94ce90c6a",
                          element: COL,
                          data: {},
                          elements: [
                            {
                              node: "cf477c1d6",
                              element: PANEL,
                              data: {
                                bg_color: "none",
                                border_color: "none",
                                hoverable: false,
                                focusable: false,
                                backdrop_blur: false,
                                padding: "none",
                                rounded: "none",
                                label: "Workforce Productivity & Cost Efficiency panel",
                                class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm",
                              },
                              elements: [
                                {
                                  node: "432a2a004",
                                  element: FEATURE_CARD,
                                  data: {
                                    title: "Workforce Productivity & Cost Efficiency",
                                    text: "Align workforce resources with passenger volumes, operating schedules and business demand.",
                                    class: "text-center",
                                    variant: "plain",
                                    icon_position: "top",
                                    align: "center",
                                    icon_size: "md",
                                    icon: "Gauge",
                                  },
                                },
                              ],
                            },
                          ],
                        },
                        {
                          node: "cbae24986",
                          element: COL,
                          data: {},
                          elements: [
                            {
                              node: "8d3bf6703",
                              element: PANEL,
                              data: {
                                bg_color: "none",
                                border_color: "none",
                                hoverable: false,
                                focusable: false,
                                backdrop_blur: false,
                                padding: "none",
                                rounded: "none",
                                label: "Passenger & Customer Experience panel",
                                class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm",
                              },
                              elements: [
                                {
                                  node: "23c21e19b",
                                  element: FEATURE_CARD,
                                  data: {
                                    title: "Passenger & Customer Experience",
                                    text: "Reinforce responsive service delivery, professional customer interactions and consistent service standards.",
                                    class: "text-center",
                                    variant: "plain",
                                    icon_position: "top",
                                    align: "center",
                                    icon_size: "md",
                                    icon: "Smile",
                                  },
                                },
                              ],
                            },
                          ],
                        },
                        {
                          node: "19f9dadbd",
                          element: COL,
                          data: {},
                          elements: [
                            {
                              node: "f8b32d8e1",
                              element: PANEL,
                              data: {
                                bg_color: "none",
                                border_color: "none",
                                hoverable: false,
                                focusable: false,
                                backdrop_blur: false,
                                padding: "none",
                                rounded: "none",
                                label: "Performance Accountability & Oversight panel",
                                class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm",
                              },
                              elements: [
                                {
                                  node: "040d3fc66",
                                  element: FEATURE_CARD,
                                  data: {
                                    title: "Performance Accountability & Oversight",
                                    text: "Support adherence to established operating standards through workforce visibility, performance monitoring and structured reporting.",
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
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          node: "b129b4d5c",
          element: DIV,
          data: { tag: "div", class: "max-w-6xl mx-auto" },
          elements: [
            {
              node: "638f45f20",
              element: LINK,
              data: {
                label: "Explore Related Solutions →",
                to: "/solutions",
                variant: "ghost",
                class: "inline-block !bg-transparent !text-primary font-semibold hover:underline !px-0",
              },
            },
          ],
        },
      ],
    },
    {
      node: "149febbb4",
      element: SECTION,
      data: {
        label: "Facilities & Site Services",
        class: "py-14 px-4 scroll-mt-20",
        id: "facilities-site-services",
      },
      elements: [
        {
          node: "a01590920",
          element: ROW,
          data: { layout: "[55,45]", spacing: 4, class: "max-w-6xl mx-auto mb-8 items-center" },
          elements: [
            {
              node: "83bde25c9",
              element: COL,
              data: {},
              elements: [
                {
                  node: "c83c1f65d",
                  element: ICON,
                  data: { icon: "Building2", class: "text-primary mb-3 w-8 h-8" },
                },
                {
                  node: "addc83a66",
                  element: HEADING,
                  data: { text: "Facilities & Site Services", class: "mb-2 font-bold", level: "h2", size: "2xl" },
                },
                {
                  node: "0ed52e358",
                  element: DIV,
                  data: {
                    tag: "div",
                    class: "text-lg md:text-xl font-semibold mb-4 text-primary",
                    text: "Site Readiness. Management Efficiency. Service Reliability.",
                  },
                },
                {
                  node: "f84390543",
                  element: PARAGRAPH,
                  data: {
                    text: "Commercial facilities and operating sites depend on coordinated workforce resources, consistent service execution and effective daily management to maintain site readiness, operational continuity and business performance.",
                    class: "text-muted-foreground mb-3",
                  },
                },
                {
                  node: "dc945f4dc",
                  element: PARAGRAPH,
                  data: {
                    text: "Primstone delivers managed operational teams and flexible workforce solutions that support site readiness, workforce coordination and daily facility operations. Through structured service delivery, dedicated on-site supervision under our managed-service model and technology-enabled performance oversight, we help clients reduce management demands, optimize labor utilization and maintain consistent service standards.",
                    class: "text-muted-foreground mb-3",
                  },
                },
              ],
            },
            {
              node: "bacedb792",
              element: COL,
              data: {},
              elements: [
                {
                  node: "99aff4c92",
                  element: IMAGE,
                  data: {
                    class: "rounded-xl shadow-md",
                    background_image: [
                      {
                        name: "11_Industry_Facilities.webp",
                        size: 164846,
                        type: "image",
                        src: "https://res.cloudinary.com/dxwex1ys6/image/upload/v1798480855/loopar/dev/pwl/public/11_Industry_Facilities_vm9lzz.webp",
                        previewSrc: "https://res.cloudinary.com/dxwex1ys6/image/upload/c_fill,w_200,h_200,f_auto,q_auto/v1798480855/loopar/dev/pwl/public/11_Industry_Facilities_vm9lzz.webp",
                      },
                    ],
                    aspect_ratio: "4:3",
                    alt: "Facilities & Site Services",
                  },
                },
              ],
            },
          ],
        },
        {
          node: "44ca9f2fb",
          element: DIV,
          data: { tag: "div", class: "w-full max-w-6xl mx-auto mb-6" },
          elements: [
            {
              node: "6b61ccb2e",
              element: ACCORDION,
              data: { class: "bg-card" },
              elements: [
                {
                  node: "4cbe155ce",
                  element: ACCORDION_ITEM,
                  data: { title: "Core Service Capabilities", class: "rounded-xl [&>summary]:text-sm [&>summary]:font-semibold [&>summary]:uppercase [&>summary]:tracking-wider [&>summary]:text-primary" },
                  elements: [
                    {
                      node: "59d6f7463",
                      element: MARKDOWN,
                      data: {
                        label: "List",
                        class: "[&_ul]:grid [&_ul]:sm:grid-cols-2 [&_ul]:lg:grid-cols-3 [&_ul]:gap-x-6 [&_ul]:gap-y-2 [&_ul]:list-disc [&_ul]:pl-5 [&_li]:text-muted-foreground",
                        value: `* Site preparation and operational readiness
* Daily facility operations support
* Dedicated workforce teams and on-site supervision
* Workforce scheduling and coverage management
* Task coordination and workflow execution
* Service quality and performance monitoring`,
                      },
                    },
                  ],
                },
                {
                  node: "037e3fc5c",
                  element: ACCORDION_ITEM,
                  data: { title: "Delivering Measurable Business Value", class: "rounded-xl [&>summary]:text-sm [&>summary]:font-semibold [&>summary]:uppercase [&>summary]:tracking-wider [&>summary]:text-primary" },
                  elements: [
                    {
                      node: "88e7447e8",
                      element: ROW,
                      data: { layout: "[25,25,25,25]", spacing: 4, class: "w-full" },
                      elements: [
                        {
                          node: "c3f682693",
                          element: COL,
                          data: {},
                          elements: [
                            {
                              node: "51ecde733",
                              element: PANEL,
                              data: {
                                bg_color: "none",
                                border_color: "none",
                                hoverable: false,
                                focusable: false,
                                backdrop_blur: false,
                                padding: "none",
                                rounded: "none",
                                label: "Site Readiness & Operational Continuity panel",
                                class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm",
                              },
                              elements: [
                                {
                                  node: "be19d8e80",
                                  element: FEATURE_CARD,
                                  data: {
                                    title: "Site Readiness & Operational Continuity",
                                    text: "Maintain dependable workforce coverage and coordinated execution of daily site requirements.",
                                    class: "text-center",
                                    variant: "plain",
                                    icon_position: "top",
                                    align: "center",
                                    icon_size: "md",
                                    icon: "Building2",
                                  },
                                },
                              ],
                            },
                          ],
                        },
                        {
                          node: "df0dba83a",
                          element: COL,
                          data: {},
                          elements: [
                            {
                              node: "8fdd8ad00",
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
                                  node: "8ddf79ca8",
                                  element: FEATURE_CARD,
                                  data: {
                                    title: "Management Efficiency",
                                    text: "Reduce day-to-day supervisory demands through Primstone-led operational teams, allowing client leadership to focus on core business priorities.",
                                    class: "text-center",
                                    variant: "plain",
                                    icon_position: "top",
                                    align: "center",
                                    icon_size: "md",
                                    icon: "Briefcase",
                                  },
                                },
                              ],
                            },
                          ],
                        },
                        {
                          node: "1cffaf64f",
                          element: COL,
                          data: {},
                          elements: [
                            {
                              node: "2778ade2b",
                              element: PANEL,
                              data: {
                                bg_color: "none",
                                border_color: "none",
                                hoverable: false,
                                focusable: false,
                                backdrop_blur: false,
                                padding: "none",
                                rounded: "none",
                                label: "Labor Productivity & Cost Efficiency panel",
                                class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm",
                              },
                              elements: [
                                {
                                  node: "3cbf10c26",
                                  element: FEATURE_CARD,
                                  data: {
                                    title: "Labor Productivity & Cost Efficiency",
                                    text: "Align workforce resources, schedules and task assignments with site-specific operational requirements.",
                                    class: "text-center",
                                    variant: "plain",
                                    icon_position: "top",
                                    align: "center",
                                    icon_size: "md",
                                    icon: "Gauge",
                                  },
                                },
                              ],
                            },
                          ],
                        },
                        {
                          node: "e7d8e5c5c",
                          element: COL,
                          data: {},
                          elements: [
                            {
                              node: "87b4f1901",
                              element: PANEL,
                              data: {
                                bg_color: "none",
                                border_color: "none",
                                hoverable: false,
                                focusable: false,
                                backdrop_blur: false,
                                padding: "none",
                                rounded: "none",
                                label: "Service Quality & Accountability panel",
                                class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm",
                              },
                              elements: [
                                {
                                  node: "a5e610860",
                                  element: FEATURE_CARD,
                                  data: {
                                    title: "Service Quality & Accountability",
                                    text: "Reinforce client-defined service standards through structured oversight, workforce visibility and performance reporting.",
                                    class: "text-center",
                                    variant: "plain",
                                    icon_position: "top",
                                    align: "center",
                                    icon_size: "md",
                                    icon: "BadgeCheck",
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
          node: "955c2050e",
          element: DIV,
          data: { tag: "div", class: "max-w-6xl mx-auto" },
          elements: [
            {
              node: "df003c585",
              element: LINK,
              data: {
                label: "Explore Related Solutions →",
                to: "/solutions",
                variant: "ghost",
                class: "inline-block !bg-transparent !text-primary font-semibold hover:underline !px-0",
              },
            },
          ],
        },
      ],
    },
    {
      node: "64a48f797",
      element: SECTION,
      data: {
        label: "Hospitality & Customer Service",
        class: "py-14 px-4 scroll-mt-20 bg-secondary/25",
        id: "hospitality-customer-service",
      },
      elements: [
        {
          node: "6e9944e59",
          element: ROW,
          data: { layout: "[55,45]", spacing: 4, class: "max-w-6xl mx-auto mb-8 items-center" },
          elements: [
            {
              node: "f525ac3fb",
              element: COL,
              data: {},
              elements: [
                {
                  node: "09aa12d2f",
                  element: ICON,
                  data: { icon: "ConciergeBell", class: "text-primary mb-3 w-8 h-8" },
                },
                {
                  node: "be0e3db4b",
                  element: HEADING,
                  data: { text: "Hospitality & Customer Service", class: "mb-2 font-bold", level: "h2", size: "2xl" },
                },
                {
                  node: "57de7ea94",
                  element: DIV,
                  data: {
                    tag: "div",
                    class: "text-lg md:text-xl font-semibold mb-4 text-primary",
                    text: "Service Excellence. Workforce Responsiveness. Customer Experience.",
                  },
                },
                {
                  node: "f12a6bb87",
                  element: PARAGRAPH,
                  data: {
                    text: "Hospitality and customer-facing businesses depend on professional service delivery, responsive workforce management and consistent customer experiences to strengthen brand reputation, customer satisfaction and business performance.",
                    class: "text-muted-foreground mb-3",
                  },
                },
                {
                  node: "7fc3cd09a",
                  element: PARAGRAPH,
                  data: {
                    text: "Primstone delivers managed operational teams and flexible workforce solutions that support guest-facing services, administrative functions and daily service operations. By aligning workforce deployment with customer demand, operating schedules and client-defined service standards, we help businesses enhance service quality, optimize labor utilization and maintain responsive, dependable operations.",
                    class: "text-muted-foreground mb-3",
                  },
                },
              ],
            },
            {
              node: "dd4b77e33",
              element: COL,
              data: {},
              elements: [
                {
                  node: "38d72d74d",
                  element: IMAGE,
                  data: {
                    class: "rounded-xl shadow-md",
                    background_image: [
                      {
                        name: "12_Industry_Hospitality.webp",
                        size: 142052,
                        type: "image",
                        src: "https://res.cloudinary.com/dxwex1ys6/image/upload/v1798480855/loopar/dev/pwl/public/12_Industry_Hospitality_ajw4bv.webp",
                        previewSrc: "https://res.cloudinary.com/dxwex1ys6/image/upload/c_fill,w_200,h_200,f_auto,q_auto/v1798480855/loopar/dev/pwl/public/12_Industry_Hospitality_ajw4bv.webp",
                      },
                    ],
                    aspect_ratio: "4:3",
                    alt: "Hospitality & Customer Service",
                  },
                },
              ],
            },
          ],
        },
        {
          node: "741631460",
          element: DIV,
          data: { tag: "div", class: "w-full max-w-6xl mx-auto mb-6" },
          elements: [
            {
              node: "928c683ca",
              element: ACCORDION,
              data: { class: "bg-card" },
              elements: [
                {
                  node: "e8328892c",
                  element: ACCORDION_ITEM,
                  data: { title: "Core Service Capabilities", class: "rounded-xl [&>summary]:text-sm [&>summary]:font-semibold [&>summary]:uppercase [&>summary]:tracking-wider [&>summary]:text-primary" },
                  elements: [
                    {
                      node: "e658311bf",
                      element: MARKDOWN,
                      data: {
                        label: "List",
                        class: "[&_ul]:grid [&_ul]:sm:grid-cols-2 [&_ul]:lg:grid-cols-3 [&_ul]:gap-x-6 [&_ul]:gap-y-2 [&_ul]:list-disc [&_ul]:pl-5 [&_li]:text-muted-foreground",
                        value: `* Frontline guest and customer service support
* Customer assistance and service coordination
* Administrative and back-office support
* Workforce scheduling and coverage management
* Seasonal and peak-demand workforce deployment
* Service quality and performance monitoring`,
                      },
                    },
                  ],
                },
                {
                  node: "0deca8604",
                  element: ACCORDION_ITEM,
                  data: { title: "Delivering Measurable Business Value", class: "rounded-xl [&>summary]:text-sm [&>summary]:font-semibold [&>summary]:uppercase [&>summary]:tracking-wider [&>summary]:text-primary" },
                  elements: [
                    {
                      node: "00e12cb62",
                      element: ROW,
                      data: { layout: "[25,25,25,25]", spacing: 4, class: "w-full" },
                      elements: [
                        {
                          node: "b5fefe496",
                          element: COL,
                          data: {},
                          elements: [
                            {
                              node: "6788ce9dc",
                              element: PANEL,
                              data: {
                                bg_color: "none",
                                border_color: "none",
                                hoverable: false,
                                focusable: false,
                                backdrop_blur: false,
                                padding: "none",
                                rounded: "none",
                                label: "Guest & Customer Experience panel",
                                class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm",
                              },
                              elements: [
                                {
                                  node: "4a9c9ddbf",
                                  element: FEATURE_CARD,
                                  data: {
                                    title: "Guest & Customer Experience",
                                    text: "Support customer satisfaction through professional interactions, responsive assistance and consistent service delivery.",
                                    class: "text-center",
                                    variant: "plain",
                                    icon_position: "top",
                                    align: "center",
                                    icon_size: "md",
                                    icon: "Smile",
                                  },
                                },
                              ],
                            },
                          ],
                        },
                        {
                          node: "50646b688",
                          element: COL,
                          data: {},
                          elements: [
                            {
                              node: "0fc1c6ee0",
                              element: PANEL,
                              data: {
                                bg_color: "none",
                                border_color: "none",
                                hoverable: false,
                                focusable: false,
                                backdrop_blur: false,
                                padding: "none",
                                rounded: "none",
                                label: "Service Excellence & Brand Standards panel",
                                class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm",
                              },
                              elements: [
                                {
                                  node: "f63bad941",
                                  element: FEATURE_CARD,
                                  data: {
                                    title: "Service Excellence & Brand Standards",
                                    text: "Reinforce client-defined service expectations and brand standards through structured workforce preparation and performance oversight.",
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
                        {
                          node: "0d19ec3f2",
                          element: COL,
                          data: {},
                          elements: [
                            {
                              node: "f43adf033",
                              element: PANEL,
                              data: {
                                bg_color: "none",
                                border_color: "none",
                                hoverable: false,
                                focusable: false,
                                backdrop_blur: false,
                                padding: "none",
                                rounded: "none",
                                label: "Labor Productivity & Cost Efficiency panel",
                                class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm",
                              },
                              elements: [
                                {
                                  node: "2cd5b93bf",
                                  element: FEATURE_CARD,
                                  data: {
                                    title: "Labor Productivity & Cost Efficiency",
                                    text: "Align workforce resources with customer volumes, operating schedules and service demand.",
                                    class: "text-center",
                                    variant: "plain",
                                    icon_position: "top",
                                    align: "center",
                                    icon_size: "md",
                                    icon: "Gauge",
                                  },
                                },
                              ],
                            },
                          ],
                        },
                        {
                          node: "8c66545fc",
                          element: COL,
                          data: {},
                          elements: [
                            {
                              node: "8e8e9f291",
                              element: PANEL,
                              data: {
                                bg_color: "none",
                                border_color: "none",
                                hoverable: false,
                                focusable: false,
                                backdrop_blur: false,
                                padding: "none",
                                rounded: "none",
                                label: "Workforce Responsiveness & Accountability panel",
                                class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm",
                              },
                              elements: [
                                {
                                  node: "0454163b2",
                                  element: FEATURE_CARD,
                                  data: {
                                    title: "Workforce Responsiveness & Accountability",
                                    text: "Adapt workforce coverage to changing business needs while maintaining attendance visibility and measurable performance oversight.",
                                    class: "text-center",
                                    variant: "plain",
                                    icon_position: "top",
                                    align: "center",
                                    icon_size: "md",
                                    icon: "UserCheck",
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
          node: "4a3ebcc7d",
          element: DIV,
          data: { tag: "div", class: "max-w-6xl mx-auto" },
          elements: [
            {
              node: "0c70a5d4a",
              element: LINK,
              data: {
                label: "Explore Related Solutions →",
                to: "/solutions",
                variant: "ghost",
                class: "inline-block !bg-transparent !text-primary font-semibold hover:underline !px-0",
              },
            },
          ],
        },
      ],
    },
    {
      node: "55eed6536",
      element: SECTION,
      data: { label: "Retail Operations", class: "py-14 px-4 scroll-mt-20", id: "retail-operations" },
      elements: [
        {
          node: "0ff484dcf",
          element: ROW,
          data: { layout: "[55,45]", spacing: 4, class: "max-w-6xl mx-auto mb-8 items-center" },
          elements: [
            {
              node: "6a1980300",
              element: COL,
              data: {},
              elements: [
                { node: "a45fb163c", element: ICON, data: { icon: "Store", class: "text-primary mb-3 w-8 h-8" } },
                {
                  node: "7f5984584",
                  element: HEADING,
                  data: { text: "Retail Operations", class: "mb-2 font-bold", level: "h2", size: "2xl" },
                },
                {
                  node: "08e8b4fc4",
                  element: DIV,
                  data: {
                    tag: "div",
                    class: "text-lg md:text-xl font-semibold mb-4 text-primary",
                    text: "Flexible Capacity. Efficient Operations. Service Reliability.",
                  },
                },
                {
                  node: "be9f7ee03",
                  element: PARAGRAPH,
                  data: {
                    text: "Retail businesses operate in demand-driven environments where workforce flexibility, store readiness and consistent customer service are essential to operational efficiency, brand performance and customer satisfaction.",
                    class: "text-muted-foreground mb-3",
                  },
                },
                {
                  node: "738ae35bb",
                  element: PARAGRAPH,
                  data: {
                    text: "Primstone delivers managed operational teams and flexible workforce solutions that support daily store operations, inventory activities and customer-facing services. By aligning workforce resources with customer traffic, seasonal demand and operating requirements, we help retailers optimize labor utilization, maintain operational continuity and deliver consistent service experiences.",
                    class: "text-muted-foreground mb-3",
                  },
                },
              ],
            },
            {
              node: "b5ba49d09",
              element: COL,
              data: {},
              elements: [
                {
                  node: "f305211ef",
                  element: IMAGE,
                  data: {
                    class: "rounded-xl shadow-md",
                    background_image: [
                      {
                        name: "13_Industry_Retail.webp",
                        size: 130676,
                        type: "image",
                        src: "https://res.cloudinary.com/dxwex1ys6/image/upload/v1798480855/loopar/dev/pwl/public/13_Industry_Retail_uvhv6a.webp",
                        previewSrc: "https://res.cloudinary.com/dxwex1ys6/image/upload/c_fill,w_200,h_200,f_auto,q_auto/v1798480855/loopar/dev/pwl/public/13_Industry_Retail_uvhv6a.webp",
                      },
                    ],
                    aspect_ratio: "4:3",
                    alt: "Retail Operations",
                  },
                },
              ],
            },
          ],
        },
        {
          node: "b77c74e28",
          element: DIV,
          data: { tag: "div", class: "w-full max-w-6xl mx-auto mb-6" },
          elements: [
            {
              node: "15fa2f977",
              element: ACCORDION,
              data: { class: "bg-card" },
              elements: [
                {
                  node: "c918c3baa",
                  element: ACCORDION_ITEM,
                  data: { title: "Core Service Capabilities", class: "rounded-xl [&>summary]:text-sm [&>summary]:font-semibold [&>summary]:uppercase [&>summary]:tracking-wider [&>summary]:text-primary" },
                  elements: [
                    {
                      node: "83867af6a",
                      element: MARKDOWN,
                      data: {
                        label: "List",
                        class: "[&_ul]:grid [&_ul]:sm:grid-cols-2 [&_ul]:lg:grid-cols-3 [&_ul]:gap-x-6 [&_ul]:gap-y-2 [&_ul]:list-disc [&_ul]:pl-5 [&_li]:text-muted-foreground",
                        value: `* Daily store operations and site readiness
* Inventory and merchandise support
* Frontline customer service and assistance
* Workforce scheduling and coverage management
* Seasonal and peak-demand workforce deployment
* Service quality and performance monitoring`,
                      },
                    },
                  ],
                },
                {
                  node: "5289f59fe",
                  element: ACCORDION_ITEM,
                  data: { title: "Delivering Measurable Business Value", class: "rounded-xl [&>summary]:text-sm [&>summary]:font-semibold [&>summary]:uppercase [&>summary]:tracking-wider [&>summary]:text-primary" },
                  elements: [
                    {
                      node: "4732f671f",
                      element: ROW,
                      data: { layout: "[25,25,25,25]", spacing: 4, class: "w-full" },
                      elements: [
                        {
                          node: "e6dd53307",
                          element: COL,
                          data: {},
                          elements: [
                            {
                              node: "4727e0edb",
                              element: PANEL,
                              data: {
                                bg_color: "none",
                                border_color: "none",
                                hoverable: false,
                                focusable: false,
                                backdrop_blur: false,
                                padding: "none",
                                rounded: "none",
                                label: "Workforce Scalability panel",
                                class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm",
                              },
                              elements: [
                                {
                                  node: "17d2a0466",
                                  element: FEATURE_CARD,
                                  data: {
                                    title: "Workforce Scalability",
                                    text: "Adapt workforce capacity to seasonal fluctuations, promotional periods and changing customer demand.",
                                    class: "text-center",
                                    variant: "plain",
                                    icon_position: "top",
                                    align: "center",
                                    icon_size: "md",
                                    icon: "TrendingUp",
                                  },
                                },
                              ],
                            },
                          ],
                        },
                        {
                          node: "c25a09f14",
                          element: COL,
                          data: {},
                          elements: [
                            {
                              node: "e311c2edf",
                              element: PANEL,
                              data: {
                                bg_color: "none",
                                border_color: "none",
                                hoverable: false,
                                focusable: false,
                                backdrop_blur: false,
                                padding: "none",
                                rounded: "none",
                                label: "Store Readiness & Operational Efficiency panel",
                                class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm",
                              },
                              elements: [
                                {
                                  node: "3dd69bd8e",
                                  element: FEATURE_CARD,
                                  data: {
                                    title: "Store Readiness & Operational Efficiency",
                                    text: "Support coordinated daily operations, inventory activities and consistent execution of store requirements.",
                                    class: "text-center",
                                    variant: "plain",
                                    icon_position: "top",
                                    align: "center",
                                    icon_size: "md",
                                    icon: "Store",
                                  },
                                },
                              ],
                            },
                          ],
                        },
                        {
                          node: "f05f596a6",
                          element: COL,
                          data: {},
                          elements: [
                            {
                              node: "2ec570e4a",
                              element: PANEL,
                              data: {
                                bg_color: "none",
                                border_color: "none",
                                hoverable: false,
                                focusable: false,
                                backdrop_blur: false,
                                padding: "none",
                                rounded: "none",
                                label: "Labor Productivity & Cost Efficiency panel",
                                class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm",
                              },
                              elements: [
                                {
                                  node: "1f0e0f86c",
                                  element: FEATURE_CARD,
                                  data: {
                                    title: "Labor Productivity & Cost Efficiency",
                                    text: "Align workforce deployment with customer traffic, workload volumes and operating schedules.",
                                    class: "text-center",
                                    variant: "plain",
                                    icon_position: "top",
                                    align: "center",
                                    icon_size: "md",
                                    icon: "Gauge",
                                  },
                                },
                              ],
                            },
                          ],
                        },
                        {
                          node: "23e051f6e",
                          element: COL,
                          data: {},
                          elements: [
                            {
                              node: "d5f091894",
                              element: PANEL,
                              data: {
                                bg_color: "none",
                                border_color: "none",
                                hoverable: false,
                                focusable: false,
                                backdrop_blur: false,
                                padding: "none",
                                rounded: "none",
                                label: "Customer Experience & Service Accountability panel",
                                class: "p-6 h-full rounded-xl bg-card border border-border shadow-sm",
                              },
                              elements: [
                                {
                                  node: "cead7eef2",
                                  element: FEATURE_CARD,
                                  data: {
                                    title: "Customer Experience & Service Accountability",
                                    text: "Reinforce client-defined service standards through professional workforce deployment, attendance visibility and performance reporting.",
                                    class: "text-center",
                                    variant: "plain",
                                    icon_position: "top",
                                    align: "center",
                                    icon_size: "md",
                                    icon: "BadgeCheck",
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
          node: "3584c6352",
          element: DIV,
          data: { tag: "div", class: "max-w-6xl mx-auto" },
          elements: [
            {
              node: "5e332458e",
              element: LINK,
              data: {
                label: "Explore Related Solutions →",
                to: "/solutions",
                variant: "ghost",
                class: "inline-block !bg-transparent !text-primary font-semibold hover:underline !px-0",
              },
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
              node: "1fc20292c",
              element: DIV,
              data: {
                tag: "div",
                class: "text-[#A8BDA7] uppercase tracking-wider text-sm font-semibold mb-3 text-center",
                text: "COMMERCIAL PARTNERSHIPS",
              },
            },
            {
              node: "2c6c5f055",
              element: HEADING,
              data: {
                text: "Your Industry. Your Business Priorities. Our Workforce & Operational Solutions.",
                class: "mb-4 font-bold !text-white text-center",
                level: "h2",
                size: "display",
              },
            },
            {
              node: "3d17999a5",
              element: PARAGRAPH,
              data: {
                text: "Partner with Primstone to align workforce resources and operational execution with your industry's demands, service standards and strategic business objectives.",
                class: "text-lg mb-6 max-w-2xl mx-auto text-primary-foreground/90",
              },
            },
            {
              node: "be5d8d1fd",
              element: PARAGRAPH,
              data: {
                text: "Connect with our executive leadership team to discuss how our Managed Workforce & Operational Solutions and Workforce Staffing Solutions can strengthen labor productivity, cost efficiency, service excellence and long-term business performance.",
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
                        to: "/contact#business-inquiry",
                        variant: "secondary",
                        class: "inline-block w-full h-auto !whitespace-normal text-center bg-background text-primary hover:bg-background/90 px-6 py-3 rounded-lg font-semibold",
                      },
                    },
                    {
                      node: "2e0cbf619",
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
  ],
  __ENTITY__: "Page Builder",
  seo: "{\"title\":\"Industries We Support | Primstone Workforce Logistics\",\"description\":\"Industry-focused managed workforce and staffing solutions for fleet and automotive, transportation and logistics, aviation, facilities, hospitality and retail operations.\"}",
});
