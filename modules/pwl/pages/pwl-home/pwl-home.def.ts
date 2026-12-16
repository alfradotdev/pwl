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
        class: "min-h-[70vh] bg-gradient-to-b from-[#0d2b20]/85 via-[#0d2b20]/70 to-[#164A36]/60 md:bg-gradient-to-r md:from-[#0d2b20] md:from-30% md:via-[#164A36]/85 md:via-50% md:to-[#164A36]/10 md:to-75%",
        background_image: [
          {
            name: "1796764746788.jpeg",
            size: 182610,
            type: "image/jpeg",
            src: "/assets/public/1796764746788.jpeg",
            previewSrc: "/assets/public/thumbnails/1796764746788.jpeg",
          },
        ],
        background_class: "-scale-x-100 max-md:[&>*]:![background-position:35%_center]",
        background_color: "{\"r\":13,\"g\":43,\"b\":32,\"a\":1}",
        background_blend_mode: "normal",
        background_size: "auto",
        background_position: "left center",
        animation: "drift-right",
        animation_duration: "2500",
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
                { node: "8ad695d7b", element: COL, data: { class: "hidden md:block" }, elements: [] },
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
                        icon: "ClipboardCheck",
                        text: "Primstone-led teams with on-site supervision, scheduling, daily coordination and performance monitoring, providing a single point of accountability for assigned operations.",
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
                        icon: "Users",
                        text: "Qualified personnel for temporary, seasonal, peak-demand and ongoing needs, with daily direction and supervision retained by the client.",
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
            preloaded: {
              mode: "list",
              items: [
                {
                  id: 27,
                  name: "pwl-fleet-support-vehicle-preparation",
                  title: "Fleet & Vehicle Operations",
                  slug: "fleet-support-vehicle-preparation",
                  category: null,
                  app: "pwl",
                  published: 1,
                  featured: 1,
                  order: 1,
                  tags: null,
                  tagline: "Vehicle cleaning, preparation, staging, movement and inspection coordination.",
                  summary: "Vehicle preparation, cleaning, staging, movement and inspection coordination designed to support fleet readiness, efficient turnaround and consistent service standards.",
                  description: `## Optimizing Fleet Performance Through Managed Workforce Solutions

Primstone delivers integrated workforce and operational solutions designed to support fleet productivity, accelerate vehicle turnaround and optimize labor utilization across vehicle rental, fleet management and automotive operations.

Our service delivery models combine dedicated workforce teams, on-site operational leadership under our managed-service model and flexible staffing capacity to align workforce performance with business demand and commercial objectives.

## Core Service Capabilities

<div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 12px;"><div style="border: 1px solid hsl(var(--border)); border-radius: 12px; padding: 14px 16px; background: hsl(var(--card)); font-weight: 600;">Vehicle Cleaning &amp; Preparation</div><div style="border: 1px solid hsl(var(--border)); border-radius: 12px; padding: 14px 16px; background: hsl(var(--card)); font-weight: 600;">Vehicle Movement &amp; Staging</div><div style="border: 1px solid hsl(var(--border)); border-radius: 12px; padding: 14px 16px; background: hsl(var(--card)); font-weight: 600;">Fleet Readiness &amp; Turnaround Coordination</div><div style="border: 1px solid hsl(var(--border)); border-radius: 12px; padding: 14px 16px; background: hsl(var(--card)); font-weight: 600;">Vehicle Inspection Support &amp; Documentation</div><div style="border: 1px solid hsl(var(--border)); border-radius: 12px; padding: 14px 16px; background: hsl(var(--card)); font-weight: 600;">Workforce Scheduling &amp; Deployment</div><div style="border: 1px solid hsl(var(--border)); border-radius: 12px; padding: 14px 16px; background: hsl(var(--card)); font-weight: 600;">On-Site Supervision &amp; Quality Oversight</div></div>

## Driving Commercial & Operational Value

<div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 12px;"><div style="border: 1px solid hsl(var(--border)); border-radius: 12px; padding: 14px 16px; background: hsl(var(--card));"><strong>Fleet Productivity</strong><br/>Support vehicle availability and operational throughput through coordinated workforce execution.</div><div style="border: 1px solid hsl(var(--border)); border-radius: 12px; padding: 14px 16px; background: hsl(var(--card));"><strong>Operating Cost Efficiency</strong><br/>Align labor utilization with fleet volumes, business demand and productivity requirements.</div><div style="border: 1px solid hsl(var(--border)); border-radius: 12px; padding: 14px 16px; background: hsl(var(--card));"><strong>Management Efficiency</strong><br/>Reduce day-to-day supervisory demands through dedicated operational leadership under our managed-service model.</div><div style="border: 1px solid hsl(var(--border)); border-radius: 12px; padding: 14px 16px; background: hsl(var(--card));"><strong>Performance Accountability</strong><br/>Monitor workforce productivity, vehicle turnaround, service quality and labor utilization against client-defined performance objectives.</div></div>

## Your Strategic Fleet Operations Partner

Partner with Primstone to align workforce performance with your fleet operations and commercial objectives.`,
                  deliverables: null,
                  not_included: null,
                  icon: "Car",
                  cover_image: "[{\"name\": \"sedan.jpg\", \"type\": \"image\", \"src\": \"https://images.unsplash.com/photo-1773063250524-38ac5eebd3c5?auto=format&fit=crop&w=1200&q=80\"}]",
                  images: null,
                  pricing_model: "hidden",
                  price: null,
                  currency: null,
                  price_unit: null,
                  duration_estimate: null,
                  cta_label: "Request a Business Consultation",
                  cta_url: "/contact?service=fleet-support-vehicle-preparation#business-inquiry",
                  cta_secondary_label: null,
                  cta_secondary_url: null,
                  seo_title: "Fleet & Vehicle Operations | Primstone Workforce Logistics",
                  seo_description: "Vehicle preparation, cleaning, staging, movement and inspection coordination designed to support fleet readiness, efficient turnaround and consistent service standards.",
                  translations: null,
                  __created_at__: "2026-12-06T21:24:20.054Z",
                  __updated_at__: "2026-12-15T23:59:52.150Z",
                  __deleted_at__: null,
                  __document_status__: 1,
                  __created_by__: "Administrator",
                  __version__: 3,
                  __amended_from__: null,
                },
                {
                  id: 1,
                  name: "felix-viviendas",
                  title: "Viviendas de concreto y bloque",
                  slug: "viviendas-concreto-bloque",
                  category: "Construcción",
                  app: "felix",
                  published: 1,
                  featured: 1,
                  order: 1,
                  tags: null,
                  tagline: null,
                  summary: "Fundición de zapatas, columnas y soleras; armado de hierro; paredes de bloque y techo fundido o de lámina aluzinc — su casa bien construida desde el cimiento.",
                  description: null,
                  deliverables: null,
                  not_included: null,
                  icon: "House",
                  cover_image: "[{\"name\": \"WhatsApp_Image_2026-07-30_at_8.58.17_PM_bukeuc.jpg\", \"type\": \"image\", \"src\": \"https://res.cloudinary.com/dgkwgmipj/image/upload/v1785461404/WhatsApp_Image_2026-07-30_at_8.58.17_PM_bukeuc.jpg\"}]",
                  images: null,
                  pricing_model: "hidden",
                  price: null,
                  currency: null,
                  price_unit: null,
                  duration_estimate: null,
                  cta_label: "Solicitar presupuesto gratis",
                  cta_url: "/contacto",
                  cta_secondary_label: null,
                  cta_secondary_url: null,
                  seo_title: null,
                  seo_description: null,
                  translations: null,
                  __created_at__: "2026-11-27T02:18:18.539Z",
                  __updated_at__: "2026-11-27T02:19:37.580Z",
                  __deleted_at__: null,
                  __document_status__: 1,
                  __created_by__: "Administrator",
                  __version__: 1,
                  __amended_from__: null,
                },
                {
                  id: 28,
                  name: "pwl-logistics-dispatch-coordination",
                  title: "Logistics & Dispatch",
                  slug: "logistics-dispatch-coordination",
                  category: null,
                  app: "pwl",
                  published: 1,
                  featured: 1,
                  order: 2,
                  tags: null,
                  tagline: "Dispatch coordination, workforce scheduling, resource allocation and workflow management.",
                  summary: "Scheduling, dispatch coordination and workforce assignments designed to support operational flow, resource utilization and timely service execution.",
                  description: `## Managed Workforce Solutions. Optimized Operational Performance.

Primstone delivers managed workforce and operational solutions that integrate dispatch coordination, resource planning and on-site leadership to enhance operational throughput, labor efficiency and service reliability.

By assuming responsibility for defined operational functions, our managed workforce teams enable clients to streamline daily execution and focus on their core business priorities. Complementary workforce staffing solutions provide additional capacity to meet evolving business demands.

## Core Service Capabilities

<div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 12px;"><div style="border: 1px solid hsl(var(--border)); border-radius: 12px; padding: 14px 16px; background: hsl(var(--card)); font-weight: 600;">Managed Dispatch &amp; Assignment Coordination</div><div style="border: 1px solid hsl(var(--border)); border-radius: 12px; padding: 14px 16px; background: hsl(var(--card)); font-weight: 600;">Movement &amp; Workflow Management</div><div style="border: 1px solid hsl(var(--border)); border-radius: 12px; padding: 14px 16px; background: hsl(var(--card)); font-weight: 600;">Workforce Scheduling &amp; Resource Allocation</div><div style="border: 1px solid hsl(var(--border)); border-radius: 12px; padding: 14px 16px; background: hsl(var(--card)); font-weight: 600;">On-Site Supervision &amp; Operational Oversight</div><div style="border: 1px solid hsl(var(--border)); border-radius: 12px; padding: 14px 16px; background: hsl(var(--card)); font-weight: 600;">Demand-Based Workforce Deployment</div><div style="border: 1px solid hsl(var(--border)); border-radius: 12px; padding: 14px 16px; background: hsl(var(--card)); font-weight: 600;">Exception Management &amp; Performance Reporting</div></div>

## Driving Commercial & Operational Value

<div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 12px;"><div style="border: 1px solid hsl(var(--border)); border-radius: 12px; padding: 14px 16px; background: hsl(var(--card));"><strong>Operational Throughput</strong><br/>Streamline task execution and workforce coordination to minimize bottlenecks and improve workflow efficiency.</div><div style="border: 1px solid hsl(var(--border)); border-radius: 12px; padding: 14px 16px; background: hsl(var(--card));"><strong>Operating Cost Efficiency</strong><br/>Align labor resources with business volumes and productivity requirements to support disciplined operating costs.</div><div style="border: 1px solid hsl(var(--border)); border-radius: 12px; padding: 14px 16px; background: hsl(var(--card));"><strong>Operational Continuity</strong><br/>Maintain consistent service delivery through proactive workforce planning, coordinated execution and responsive issue resolution.</div><div style="border: 1px solid hsl(var(--border)); border-radius: 12px; padding: 14px 16px; background: hsl(var(--card));"><strong>Performance Accountability</strong><br/>Monitor assignment completion, response times, labor utilization and workflow efficiency against client-defined performance objectives.</div></div>

## Your Strategic Partner in Operational Efficiency

Partner with Primstone to transform workforce management into a driver of operational efficiency and sustainable business performance.`,
                  deliverables: null,
                  not_included: null,
                  icon: "Route",
                  cover_image: "[{\"name\": \"warehouse2.jpg\", \"type\": \"image\", \"src\": \"https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=1200&q=80\"}]",
                  images: null,
                  pricing_model: "hidden",
                  price: null,
                  currency: null,
                  price_unit: null,
                  duration_estimate: null,
                  cta_label: "Request a Business Consultation",
                  cta_url: "/contact?service=logistics-dispatch-coordination#business-inquiry",
                  cta_secondary_label: null,
                  cta_secondary_url: null,
                  seo_title: "Logistics & Dispatch | Primstone",
                  seo_description: "Scheduling, dispatch coordination and workforce assignments designed to support operational flow, resource utilization and timely service execution.",
                  translations: null,
                  __created_at__: "2026-12-06T21:24:20.058Z",
                  __updated_at__: "2026-12-15T23:59:52.154Z",
                  __deleted_at__: null,
                  __document_status__: 1,
                  __created_by__: "Administrator",
                  __version__: 3,
                  __amended_from__: null,
                },
                {
                  id: 2,
                  name: "felix-apartamentos-comerciales",
                  title: "Apartamentos comerciales",
                  slug: "apartamentos-comerciales",
                  category: "Construcción",
                  app: "felix",
                  published: 1,
                  featured: 1,
                  order: 2,
                  tags: null,
                  tagline: null,
                  summary: "Edificios de apartamentos para renta o comercio: estructura de concreto, instalaciones de agua y eléctricas básicas, y acabados listos para estrenar.",
                  description: null,
                  deliverables: null,
                  not_included: null,
                  icon: "HardHat",
                  cover_image: "[{\"name\": \"WhatsApp_Image_2026-07-30_at_8.58.17_PM_1_jcefmf.jpg\", \"type\": \"image\", \"src\": \"https://res.cloudinary.com/dgkwgmipj/image/upload/v1785461403/WhatsApp_Image_2026-07-30_at_8.58.17_PM_1_jcefmf.jpg\"}]",
                  images: null,
                  pricing_model: "hidden",
                  price: null,
                  currency: null,
                  price_unit: null,
                  duration_estimate: null,
                  cta_label: "Solicitar presupuesto gratis",
                  cta_url: "/contacto",
                  cta_secondary_label: null,
                  cta_secondary_url: null,
                  seo_title: null,
                  seo_description: null,
                  translations: null,
                  __created_at__: "2026-11-27T02:18:18.545Z",
                  __updated_at__: "2026-11-27T02:19:37.586Z",
                  __deleted_at__: null,
                  __document_status__: 1,
                  __created_by__: "Administrator",
                  __version__: 1,
                  __amended_from__: null,
                },
                {
                  id: 29,
                  name: "pwl-customer-service-administrative-support",
                  title: "Customer Service & Administration",
                  slug: "customer-service-administrative-support",
                  category: null,
                  app: "pwl",
                  published: 1,
                  featured: 1,
                  order: 3,
                  tags: null,
                  tagline: "Customer-facing services, administrative operations and service coordination.",
                  summary: "Frontline customer service, administrative coordination and operational documentation that support service quality, responsiveness and business efficiency.",
                  description: `## Elevating Customer Experience. Optimizing Administrative Performance.

Primstone delivers managed workforce and operational solutions that integrate customer-facing services, administrative operations and dedicated leadership to enhance service quality, organizational productivity and cost efficiency.

By assuming responsibility for defined service functions, we help businesses streamline administrative workflows, optimize internal resources and focus on revenue-generating activities and strategic business priorities. Complementary workforce staffing solutions provide additional capacity to meet evolving business demands.

## Core Service Capabilities

<div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 12px;"><div style="border: 1px solid hsl(var(--border)); border-radius: 12px; padding: 14px 16px; background: hsl(var(--card)); font-weight: 600;">Frontline Customer &amp; Guest Services</div><div style="border: 1px solid hsl(var(--border)); border-radius: 12px; padding: 14px 16px; background: hsl(var(--card)); font-weight: 600;">Customer Inquiry &amp; Service Coordination</div><div style="border: 1px solid hsl(var(--border)); border-radius: 12px; padding: 14px 16px; background: hsl(var(--card)); font-weight: 600;">Administrative &amp; Back-Office Operations</div><div style="border: 1px solid hsl(var(--border)); border-radius: 12px; padding: 14px 16px; background: hsl(var(--card)); font-weight: 600;">Documentation &amp; Records Management</div><div style="border: 1px solid hsl(var(--border)); border-radius: 12px; padding: 14px 16px; background: hsl(var(--card)); font-weight: 600;">Scheduling &amp; Administrative Workflow Coordination</div><div style="border: 1px solid hsl(var(--border)); border-radius: 12px; padding: 14px 16px; background: hsl(var(--card)); font-weight: 600;">On-Site Supervision &amp; Service Quality Oversight</div></div>

## Driving Commercial & Operational Value

<div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 12px;"><div style="border: 1px solid hsl(var(--border)); border-radius: 12px; padding: 14px 16px; background: hsl(var(--card));"><strong>Customer Experience</strong><br/>Deliver responsive, professional and consistent customer interactions aligned with client-defined service standards.</div><div style="border: 1px solid hsl(var(--border)); border-radius: 12px; padding: 14px 16px; background: hsl(var(--card));"><strong>Administrative Productivity</strong><br/>Streamline administrative workflows to improve task efficiency, documentation accuracy and resource utilization.</div><div style="border: 1px solid hsl(var(--border)); border-radius: 12px; padding: 14px 16px; background: hsl(var(--card));"><strong>Operating Cost Efficiency</strong><br/>Optimize workforce utilization and reduce internal administrative and supervisory demands through managed service delivery.</div><div style="border: 1px solid hsl(var(--border)); border-radius: 12px; padding: 14px 16px; background: hsl(var(--card));"><strong>Performance Accountability</strong><br/>Monitor service response times, task completion, documentation accuracy and service quality against client-defined performance objectives.</div></div>

## Your Strategic Partner in Service Excellence

Partner with Primstone to elevate service performance and create lasting commercial value.`,
                  deliverables: null,
                  not_included: null,
                  icon: "Headset",
                  cover_image: "[{\"name\": \"team.jpg\", \"type\": \"image\", \"src\": \"https://images.unsplash.com/photo-1516216628859-9bccecab13ca?auto=format&fit=crop&w=1200&q=80\"}]",
                  images: null,
                  pricing_model: "hidden",
                  price: null,
                  currency: null,
                  price_unit: null,
                  duration_estimate: null,
                  cta_label: "Request a Business Consultation",
                  cta_url: "/contact?service=customer-service-administrative-support#business-inquiry",
                  cta_secondary_label: null,
                  cta_secondary_url: null,
                  seo_title: "Customer Service & Administration | Primstone",
                  seo_description: "Frontline customer service, administrative coordination and operational documentation that support service quality, responsiveness and business efficiency.",
                  translations: null,
                  __created_at__: "2026-12-06T21:24:20.063Z",
                  __updated_at__: "2026-12-15T23:59:52.162Z",
                  __deleted_at__: null,
                  __document_status__: 1,
                  __created_by__: "Administrator",
                  __version__: 3,
                  __amended_from__: null,
                },
                {
                  id: 30,
                  name: "pwl-site-facility-operations-support",
                  title: "Site & Facility Operations",
                  slug: "site-facility-operations-support",
                  category: null,
                  app: "pwl",
                  published: 1,
                  featured: 1,
                  order: 4,
                  tags: null,
                  tagline: "Site readiness, facility service coordination and operational oversight.",
                  summary: "Dedicated workforce support for site readiness, task coordination and daily facility operations, reinforcing service continuity and consistent execution.",
                  description: `## Managed Site Operations. Consistent Service Excellence.

Primstone delivers managed workforce and operational solutions that integrate dedicated site teams, on-site leadership and structured service oversight to strengthen facility readiness, workforce productivity and operational reliability.

By assuming responsibility for defined site functions, we help businesses simplify daily management, optimize operating resources and maintain consistent service standards. Complementary workforce staffing solutions provide additional capacity to accommodate changing operational demands.

## Core Service Capabilities

<div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 12px;"><div style="border: 1px solid hsl(var(--border)); border-radius: 12px; padding: 14px 16px; background: hsl(var(--card)); font-weight: 600;">Site Readiness &amp; Operational Support</div><div style="border: 1px solid hsl(var(--border)); border-radius: 12px; padding: 14px 16px; background: hsl(var(--card)); font-weight: 600;">Daily Facility Service Coordination</div><div style="border: 1px solid hsl(var(--border)); border-radius: 12px; padding: 14px 16px; background: hsl(var(--card)); font-weight: 600;">Workforce Scheduling &amp; Shift Management</div><div style="border: 1px solid hsl(var(--border)); border-radius: 12px; padding: 14px 16px; background: hsl(var(--card)); font-weight: 600;">On-Site Supervision &amp; Task Oversight</div><div style="border: 1px solid hsl(var(--border)); border-radius: 12px; padding: 14px 16px; background: hsl(var(--card)); font-weight: 600;">Site Service Standards &amp; Quality Monitoring</div><div style="border: 1px solid hsl(var(--border)); border-radius: 12px; padding: 14px 16px; background: hsl(var(--card)); font-weight: 600;">Operational Issue Resolution &amp; Reporting</div></div>

## Driving Commercial & Operational Value

<div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 12px;"><div style="border: 1px solid hsl(var(--border)); border-radius: 12px; padding: 14px 16px; background: hsl(var(--card));"><strong>Site Readiness</strong><br/>Maintain organized, service-ready operating environments aligned with business requirements.</div><div style="border: 1px solid hsl(var(--border)); border-radius: 12px; padding: 14px 16px; background: hsl(var(--card));"><strong>Operating Cost Efficiency</strong><br/>Align workforce resources and service activities with site demands to support disciplined labor expenditure.</div><div style="border: 1px solid hsl(var(--border)); border-radius: 12px; padding: 14px 16px; background: hsl(var(--card));"><strong>Management Efficiency</strong><br/>Simplify daily site management through a single point of operational accountability, dedicated supervision and coordinated service execution.</div><div style="border: 1px solid hsl(var(--border)); border-radius: 12px; padding: 14px 16px; background: hsl(var(--card));"><strong>Performance Accountability</strong><br/>Monitor site readiness, task completion, service quality and issue resolution against client-defined performance objectives.</div></div>

## Your Strategic Partner in Site Performance

Partner with Primstone to strengthen the reliability, efficiency and performance of your operating environments.`,
                  deliverables: null,
                  not_included: null,
                  icon: "Building2",
                  cover_image: "[{\"name\": \"warehouse.jpg\", \"type\": \"image\", \"src\": \"https://images.unsplash.com/photo-1586528116022-aeda1613c63d?auto=format&fit=crop&w=1200&q=80\"}]",
                  images: null,
                  pricing_model: "hidden",
                  price: null,
                  currency: null,
                  price_unit: null,
                  duration_estimate: null,
                  cta_label: "Request a Business Consultation",
                  cta_url: "/contact?service=site-facility-operations-support#business-inquiry",
                  cta_secondary_label: null,
                  cta_secondary_url: null,
                  seo_title: "Site & Facility Operations | Primstone Workforce Logistics",
                  seo_description: "Dedicated workforce support for site readiness, task coordination and daily facility operations, reinforcing service continuity and consistent execution.",
                  translations: null,
                  __created_at__: "2026-12-06T21:24:20.067Z",
                  __updated_at__: "2026-12-15T23:59:52.169Z",
                  __deleted_at__: null,
                  __document_status__: 1,
                  __created_by__: "Administrator",
                  __version__: 3,
                  __amended_from__: null,
                },
              ],
              total: 12,
              page: 1,
              page_size: 6,
              total_pages: 2,
              fields: [
                {
                  element: INPUT,
                  name: "name",
                  label: "Name",
                  multiple: 0,
                  format: null,
                  options: null,
                  placeholder: null,
                  show_in_card: 0,
                  show_in_detail: 0,
                  hidden: 0,
                },
                { element: "_section", label: "Identity", name: null },
                {
                  element: INPUT,
                  name: "title",
                  label: "Title",
                  multiple: 0,
                  format: null,
                  options: null,
                  placeholder: null,
                  show_in_card: 0,
                  show_in_detail: 0,
                  hidden: 0,
                },
                {
                  element: INPUT,
                  name: "slug",
                  label: "Slug",
                  multiple: 0,
                  format: null,
                  options: null,
                  placeholder: null,
                  show_in_card: 0,
                  show_in_detail: 0,
                  hidden: 0,
                },
                {
                  element: CONNECTION,
                  name: "category",
                  label: "Category",
                  multiple: 0,
                  format: null,
                  options: "Service Category",
                  placeholder: null,
                  show_in_card: 0,
                  show_in_detail: 0,
                  hidden: 0,
                },
                {
                  element: CONNECTION,
                  name: "app",
                  label: "App",
                  multiple: 0,
                  format: null,
                  options: "App",
                  placeholder: null,
                  show_in_card: 0,
                  show_in_detail: 0,
                  hidden: 0,
                },
                {
                  element: SWITCH,
                  name: "published",
                  label: "Published",
                  multiple: 0,
                  format: null,
                  options: null,
                  placeholder: null,
                  show_in_card: 0,
                  show_in_detail: 0,
                  hidden: 0,
                },
                {
                  element: SWITCH,
                  name: "featured",
                  label: "Featured",
                  multiple: 0,
                  format: null,
                  options: null,
                  placeholder: null,
                  show_in_card: 0,
                  show_in_detail: 0,
                  hidden: 0,
                },
                {
                  element: INPUT,
                  name: "order",
                  label: "Order",
                  multiple: 0,
                  format: "int",
                  options: null,
                  placeholder: null,
                  show_in_card: 0,
                  show_in_detail: 0,
                  hidden: 0,
                },
                {
                  element: INPUT,
                  name: "tags",
                  label: "Tags",
                  multiple: 0,
                  format: null,
                  options: null,
                  placeholder: null,
                  show_in_card: 0,
                  show_in_detail: 0,
                  hidden: 0,
                },
                { element: "_section", label: "Content", name: null },
                {
                  element: INPUT,
                  name: "tagline",
                  label: "Tagline",
                  multiple: 0,
                  format: null,
                  options: null,
                  placeholder: null,
                  show_in_card: 0,
                  show_in_detail: 0,
                  hidden: 0,
                },
                {
                  element: TEXTAREA,
                  name: "summary",
                  label: "Summary",
                  multiple: 0,
                  format: null,
                  options: null,
                  placeholder: null,
                  show_in_card: 0,
                  show_in_detail: 0,
                  hidden: 0,
                },
                {
                  element: MARKDOWN_INPUT,
                  name: "description",
                  label: "Description",
                  multiple: 0,
                  format: null,
                  options: null,
                  placeholder: null,
                  show_in_card: 0,
                  show_in_detail: 0,
                  hidden: 0,
                },
                {
                  element: MARKDOWN_INPUT,
                  name: "deliverables",
                  label: "Deliverables",
                  multiple: 0,
                  format: null,
                  options: null,
                  placeholder: null,
                  show_in_card: 0,
                  show_in_detail: 0,
                  hidden: 0,
                },
                {
                  element: MARKDOWN_INPUT,
                  name: "not_included",
                  label: "Not included",
                  multiple: 0,
                  format: null,
                  options: null,
                  placeholder: null,
                  show_in_card: 0,
                  show_in_detail: 0,
                  hidden: 0,
                },
                { element: "_section", label: "Visual", name: null },
                {
                  element: ICON_INPUT,
                  name: "icon",
                  label: "Icon",
                  multiple: 0,
                  format: null,
                  options: null,
                  placeholder: null,
                  show_in_card: 0,
                  show_in_detail: 0,
                  hidden: 0,
                },
                {
                  element: IMAGE_INPUT,
                  name: "cover_image",
                  label: "Cover Image",
                  multiple: 0,
                  format: null,
                  options: null,
                  placeholder: null,
                  show_in_card: 0,
                  show_in_detail: 0,
                  hidden: 0,
                },
                {
                  element: IMAGE_INPUT,
                  name: "images",
                  label: "Gallery",
                  multiple: 1,
                  format: null,
                  options: null,
                  placeholder: null,
                  show_in_card: 0,
                  show_in_detail: 0,
                  hidden: 0,
                },
                { element: "_section", label: "Pricing", name: null },
                {
                  element: SELECT,
                  name: "pricing_model",
                  label: "Pricing model",
                  multiple: 0,
                  format: null,
                  options: `hidden
fixed
from
hourly
custom`,
                  placeholder: null,
                  show_in_card: 0,
                  show_in_detail: 0,
                  hidden: 0,
                },
                {
                  element: INPUT,
                  name: "price",
                  label: "Price",
                  multiple: 0,
                  format: "decimal",
                  options: null,
                  placeholder: null,
                  show_in_card: 0,
                  show_in_detail: 0,
                  hidden: 0,
                },
                {
                  element: INPUT,
                  name: "currency",
                  label: "Currency",
                  multiple: 0,
                  format: null,
                  options: null,
                  placeholder: "EUR / USD / MXN",
                  show_in_card: 0,
                  show_in_detail: 0,
                  hidden: 0,
                },
                {
                  element: INPUT,
                  name: "price_unit",
                  label: "Price unit",
                  multiple: 0,
                  format: null,
                  options: null,
                  placeholder: "/ project, / month, / hour",
                  show_in_card: 0,
                  show_in_detail: 0,
                  hidden: 0,
                },
                {
                  element: INPUT,
                  name: "duration_estimate",
                  label: "Duration estimate",
                  multiple: 0,
                  format: null,
                  options: null,
                  placeholder: "4-6 weeks, 1-2 months, Ongoing",
                  show_in_card: 0,
                  show_in_detail: 0,
                  hidden: 0,
                },
                { element: "_section", label: "Call to action", name: null },
                {
                  element: INPUT,
                  name: "cta_label",
                  label: "CTA label",
                  multiple: 0,
                  format: null,
                  options: null,
                  placeholder: "Get started",
                  show_in_card: 0,
                  show_in_detail: 0,
                  hidden: 0,
                },
                {
                  element: INPUT,
                  name: "cta_url",
                  label: "CTA URL",
                  multiple: 0,
                  format: null,
                  options: null,
                  placeholder: "/contact?service=...",
                  show_in_card: 0,
                  show_in_detail: 0,
                  hidden: 0,
                },
                {
                  element: INPUT,
                  name: "cta_secondary_label",
                  label: "Secondary CTA label",
                  multiple: 0,
                  format: null,
                  options: null,
                  placeholder: null,
                  show_in_card: 0,
                  show_in_detail: 0,
                  hidden: 0,
                },
                {
                  element: INPUT,
                  name: "cta_secondary_url",
                  label: "Secondary CTA URL",
                  multiple: 0,
                  format: null,
                  options: null,
                  placeholder: null,
                  show_in_card: 0,
                  show_in_detail: 0,
                  hidden: 0,
                },
                { element: "_section", label: "SEO", name: null },
                {
                  element: INPUT,
                  name: "seo_title",
                  label: "SEO title",
                  multiple: 0,
                  format: null,
                  options: null,
                  placeholder: null,
                  show_in_card: 0,
                  show_in_detail: 0,
                  hidden: 0,
                },
                {
                  element: TEXTAREA,
                  name: "seo_description",
                  label: "SEO description",
                  multiple: 0,
                  format: null,
                  options: null,
                  placeholder: null,
                  show_in_card: 0,
                  show_in_detail: 0,
                  hidden: 0,
                },
                {
                  element: TEXTAREA,
                  name: "translations",
                  label: "Translations",
                  multiple: 0,
                  format: null,
                  options: null,
                  placeholder: null,
                  show_in_card: 0,
                  show_in_detail: 0,
                  hidden: 1,
                },
              ],
            },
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
          node: "4c1b4dd8e",
          element: ROW,
          data: { layout: "[33,33,33]", spacing: 3, class: "max-w-6xl mx-auto mb-6", vertical_alignment: "stretch" },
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
                        icon: "Gauge",
                        text: "Align labor resources with workload requirements and productivity expectations to support efficient workforce utilization.",
                        class: "text-left",
                        variant: "plain",
                        align: "start",
                        icon_size: "md",
                        title: "Workforce Productivity",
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
                        icon: "PiggyBank",
                        text: "Support disciplined labor spending through demand-based workforce deployment and structured resource planning.",
                        class: "text-left",
                        variant: "plain",
                        align: "start",
                        icon_size: "md",
                        title: "Operating Cost Efficiency",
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
                        icon: "Briefcase",
                        text: "Reduce day-to-day supervisory demands through managed operational teams, allowing client leadership to focus on core business priorities.",
                        class: "text-left",
                        variant: "plain",
                        align: "start",
                        icon_size: "md",
                        title: "Management Efficiency",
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
                        icon: "BadgeCheck",
                        text: "Reinforce client-defined service standards through workforce preparation, consistent execution and quality oversight.",
                        class: "text-left",
                        variant: "plain",
                        align: "start",
                        icon_size: "md",
                        title: "Service Quality & Reliability",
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
                        icon: "TrendingUp",
                        text: "Adapt workforce capacity to seasonal fluctuations, changing business volumes and operational expansion.",
                        class: "text-left",
                        variant: "plain",
                        align: "start",
                        icon_size: "md",
                        title: "Operational Scalability",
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
                        icon: "ChartColumn",
                        text: "Establish measurable expectations and transparent reporting to support informed decisions and continuous improvement.",
                        class: "text-left",
                        variant: "plain",
                        align: "start",
                        icon_size: "md",
                        title: "Performance Accountability",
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
                        name: "lot.jpg",
                        type: "image",
                        src: "https://images.unsplash.com/photo-1593280405106-e438ebe93f5b?auto=format&fit=crop&w=1200&q=80",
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
                        name: "truck.jpg",
                        type: "image",
                        src: "https://images.unsplash.com/photo-1571989928541-674d0cf46c4a?auto=format&fit=crop&w=1200&q=80",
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
                        name: "airport.jpg",
                        type: "image",
                        src: "https://images.unsplash.com/photo-1713763169644-aa6c4d221d72?auto=format&fit=crop&w=1200&q=80",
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
                        name: "lobby.jpg",
                        type: "image",
                        src: "https://images.unsplash.com/photo-1686100510540-4c29a46de6e9?auto=format&fit=crop&w=1200&q=80",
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
                        name: "reception.jpg",
                        type: "image",
                        src: "https://images.unsplash.com/photo-1660557989695-14fac79c086d?auto=format&fit=crop&w=1200&q=80",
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
                        name: "retail.jpg",
                        type: "image",
                        src: "https://images.unsplash.com/photo-1604719312566-8912e9227c6a?auto=format&fit=crop&w=1200&q=80",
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
  __version__: 14,
  __ENTITY__: "Page Builder",
});
