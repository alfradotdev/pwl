// The entity's definition, written by the Loopar designer. Loopar runs the
// definition below; what comes before it is types only.
export default defineEntity({
  name: "Pwl Contact",
  module: "pwl",
  enable_history: 0,
  enable_comments: 0,
  doc_structure: [
    {
      node: "9d30bbf6f",
      element: BANNER,
      data: {
        text: "Let’s Discuss Your Workforce & Operational Needs",
        class: "bg-black/20 min-h-[50vh]",
        background_image: [
          {
            name: "sedan.jpg",
            type: "image",
            src: "https://images.unsplash.com/photo-1773063250524-38ac5eebd3c5?auto=format&fit=crop&w=1600&q=80",
          },
        ],
        background_color: "{\"r\":0,\"g\":0,\"b\":0,\"a\":0.45}",
        background_blend_mode: "Multiply",
        full_height: 0,
      },
      elements: [
        {
          node: "faef3ab35",
          element: DIV,
          data: {
            class: "flex flex-col justify-center bg-[#164A36]/70 backdrop-blur-md border border-white/15 shadow-xl text-white [&_p]:!text-[#F4F5F1] [&_p]:!text-center [&_p]:!text-lg w-full p-8 md:p-10 rounded-xl max-w-4xl mx-auto text-center my-10 md:my-14",
          },
          elements: [
            {
              node: "86221cf6f",
              element: DIV,
              data: {
                tag: "div",
                class: "text-[#A8BDA7] uppercase tracking-wider text-sm font-semibold mb-3 text-center",
                text: "CONTACT PRIMSTONE",
              },
            },
            {
              node: "b324489c9",
              element: HEADING,
              data: {
                text: "Let’s Discuss Your Workforce & Operational Needs",
                class: "mb-4 font-bold !text-white text-center",
                level: "h1",
                size: "display",
              },
            },
            {
              node: "e70948843",
              element: PARAGRAPH,
              data: {
                text: "Need more staffing support—or a partner to manage a dedicated operational team?",
                class: "text-base md:text-lg !text-[#F4F5F1]/85 max-w-3xl mx-auto mb-6",
              },
            },
          ],
        },
      ],
    },
    {
      node: "130b94b1b",
      element: SECTION,
      data: { label: "Intro", class: "pt-16 px-4" },
      elements: [
        {
          node: "32d26ac83",
          element: TEXT_BLOCK,
          data: { class: "max-w-3xl mx-auto" },
          elements: [
            {
              node: "95bfc452a",
              element: PARAGRAPH,
              data: {
                text: "Tell Primstone what your business is working toward. Whether you are responding to a busy season, strengthening day-to-day coverage, or looking for hands-on team management, we will help you explore a practical solution that fits your operation.",
                class: "text-muted-foreground text-lg mb-4",
              },
            },
          ],
        },
      ],
    },
    {
      node: "0f18b4cdd",
      element: SECTION,
      data: { label: "Contact", class: "py-16 px-4" },
      elements: [
        {
          node: "84693c85b",
          element: ROW,
          data: { layout: "[35,65]", spacing: 4, class: "max-w-6xl mx-auto" },
          elements: [
            {
              node: "ddceeb4ee",
              element: COL,
              data: {},
              elements: [
                {
                  node: "6d1b8480c",
                  element: MARKDOWN,
                  data: {
                    label: "ContactInfo",
                    value: `## Request a Business Consultation

Complete the form and our team will follow up to learn more about your business.

***

## Contact Information

**Primstone Workforce Logistics LLC**
100 Hartsfield Centre Parkway, Suite 500
Atlanta, GA 30354

**Phone**
Mercedes Grullon Colon: [(978) 601-8880](tel\\:+19786018880)  
Haile M. Hernandez: [(774) 339-1498](tel\\:+17743391498)

**Email**
[mgrullon@pwl.services](mailto\\:mgrullon@pwl.services)

***

## Career Inquiries

Looking for work with Primstone? Job applications are handled separately on our Careers page.

[Explore Career Opportunities](/careers)`,
                  },
                },
              ],
            },
            {
              node: "a7ea8cf0d",
              element: COL,
              data: {},
              elements: [
                {
                  node: "9b65ec533",
                  element: CONTACT_FORM,
                  data: {
                    entity: "Staffing Inquiry",
                    button_text: "Request a Business Consultation",
                    success_message: "Thank you for contacting Primstone Workforce Logistics. We have received your inquiry and look forward to learning about your business and how we may be able to help.",
                  },
                },
              ],
            },
          ],
        },
      ],
    },
    {
      node: "pwlmapsec1",
      element: SECTION,
      data: { class: "pb-16 px-4", label: "Location" },
      elements: [
        {
          node: "pwlmapel01",
          element: MAP,
          data: {
            address: "100 Hartsfield Centre Parkway, Suite 500, Atlanta, GA 30354",
            label: "Primstone Workforce Logistics LLC",
            latitude: "33.6575",
            longitude: "-84.42",
            zoom: "14",
            height: "380",
            class: "max-w-6xl mx-auto",
          },
        },
      ],
    },
    {
      node: "6cd03ba02",
      element: SECTION,
      data: { label: "ClientPortal", class: "pb-12 px-4" },
      elements: [
        {
          node: "53ac7c0b2",
          element: MARKDOWN,
          data: {
            label: "ClientPortalLink",
            class: "max-w-6xl mx-auto text-center [&_p]:!text-sm [&_p]:text-muted-foreground [&_a]:text-primary [&_a]:font-semibold",
            value: "Already a Primstone client? [Access your Client Portal](/portal).",
          },
        },
      ],
    },
    {
      node: "6528ec09a",
      element: SECTION,
      data: { label: "Closing", class: "py-16 px-4 bg-secondary/25" },
      elements: [
        {
          node: "142ed1968",
          element: TEXT_BLOCK,
          data: { class: "text-center mb-10 max-w-3xl mx-auto [&_*]:!text-center [&_p]:!text-lg" },
          elements: [
            {
              node: "9f88841cd",
              element: HEADING,
              data: {
                text: "Building Professional Business Relationships",
                class: "mb-4 font-bold",
                level: "h2",
                size: "display",
              },
            },
            {
              node: "2cb4abdf6",
              element: PARAGRAPH,
              data: {
                text: "We look forward to learning more about your business.",
                class: "text-muted-foreground text-lg mb-4",
              },
            },
          ],
        },
        {
          node: "ac47a62e7",
          element: DIV,
          data: { class: "max-w-3xl mx-auto mt-8 text-center" },
          elements: [
            {
              node: "1e878046e",
              element: DIV,
              data: {
                tag: "div",
                class: "font-bold tracking-wide uppercase",
                text: "Primstone Workforce Logistics LLC",
              },
            },
            {
              node: "4904f242b",
              element: DIV,
              data: {
                tag: "div",
                class: "text-primary text-sm font-semibold uppercase tracking-wider mt-1",
                text: "Woman-Owned | Minority-Owned",
              },
            },
          ],
        },
        {
          node: "b70ac3ec8",
          element: DIV,
          data: {
            tag: "div",
            class: "text-center font-semibold mt-2",
            text: "Managed Workforce. Operational Excellence. Real-Time Accountability.",
          },
        },
      ],
    },
  ],
  __ENTITY__: "Page Builder",
  seo: "{\"title\":\"Contact Primstone | Workforce & Operations Consultation\",\"description\":\"Need staffing or managed team support? Tell Primstone about your operation and request a business consultation.\"}",
});
