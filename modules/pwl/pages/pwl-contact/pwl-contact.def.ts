// The entity's definition, written by the Loopar designer.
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
        text: "Let's Discuss Your Business Priorities.",
        class: "bg-gradient-to-b from-[#0d2b20]/85 via-[#0d2b20]/70 to-[#164A36]/60 md:bg-gradient-to-r md:from-[#0d2b20] md:from-30% md:via-[#164A36]/85 md:via-50% md:to-[#164A36]/10 md:to-75%",
        background_image: [
          {
            name: "18_Contact_Banner.webp",
            size: 84942,
            type: "image",
            src: "https://res.cloudinary.com/dxwex1ys6/image/upload/v1798480857/loopar/dev/pwl/public/18_Contact_Banner_wivewh.webp",
            previewSrc: "https://res.cloudinary.com/dxwex1ys6/image/upload/c_fill,w_200,h_200,f_auto,q_auto/v1798480857/loopar/dev/pwl/public/18_Contact_Banner_wivewh.webp",
          },
        ],
        background_class: "max-md:[&>*]:![background-position:72%_center]",
        background_color: "{\"r\":13,\"g\":43,\"b\":32,\"a\":1}",
        background_blend_mode: "normal",
        background_size: "cover",
        background_position: "20% 18%",
        animation: "drift-right",
        animation_duration: "2500",
        full_height: 1,
      },
      elements: [
        {
          node: "faef3ab35",
          element: DIV,
          data: {
            class: "w-full max-w-6xl mx-auto px-4 py-10 md:py-14 text-white [&_p]:!text-[#F4F5F1] [&_p]:!text-lg md:[@media(max-height:950px)]:!py-6 md:[@media(max-height:950px)]:[&_h1]:!text-5xl md:[@media(max-height:950px)]:[&_h1]:!mb-3 md:[@media(max-height:950px)]:[&_p]:!text-base md:[@media(max-height:950px)]:[&_p]:!leading-snug md:[@media(max-height:950px)]:[&_p]:!mb-3",
          },
          elements: [
            {
              node: "3e9b4870d",
              element: ROW,
              data: { layout: "[58,42]", spacing: 4, class: "items-center" },
              elements: [
                {
                  node: "3d1686699",
                  element: COL,
                  data: {},
                  elements: [
                    {
                      node: "86221cf6f",
                      element: DIV,
                      data: {
                        tag: "div",
                        class: "text-[#A8BDA7] uppercase tracking-wider text-sm font-semibold mb-3",
                        text: "CONNECT WITH PRIMSTONE",
                        animation: "fade-right",
                        animation_duration: "800",
                      },
                    },
                    {
                      node: "b324489c9",
                      element: HEADING,
                      data: {
                        text: "Let's Discuss Your Business Priorities.",
                        class: "mb-4 font-bold !text-white",
                        level: "h1",
                        size: "display",
                        animation: "fade-up",
                        animation_delay: "100",
                        animation_duration: "800",
                      },
                    },
                    {
                      node: "e70948843",
                      element: PARAGRAPH,
                      data: {
                        text: "Connect with our executive leadership team to explore workforce and operational solutions tailored to your business requirements and performance objectives.",
                        class: "text-base md:text-lg !text-[#F4F5F1]/85 mb-6",
                        animation: "fade-up",
                        animation_delay: "200",
                        animation_duration: "800",
                      },
                    },
                    {
                      node: "952d4b648",
                      element: ROW,
                      data: { layout: "[100]", spacing: 4, class: "w-full max-w-xs gap-4", animation: "fade-up", animation_delay: "300", animation_duration: "800" },
                      elements: [
                        {
                          node: "779349af7",
                          element: COL,
                          data: {},
                          elements: [
                            {
                              node: "ac27ec219",
                              element: LINK,
                              data: {
                                label: "Request a Business Consultation",
                                to: "/contact#business-inquiry",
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
                { node: "afd097d5e", element: COL, data: { class: "hidden md:block" } },
              ],
            },
          ],
        },
      ],
    },
    {
      node: "0f18b4cdd",
      element: SECTION,
      data: { label: "Contact", class: "py-16 px-4 scroll-mt-20", id: "business-inquiry" },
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
                    value: `BUSINESS INQUIRIES

## Request a Business Consultation

Share your business requirements with us. Our executive leadership team will connect with you to discuss tailored workforce and operational solutions.

Your information will be handled in accordance with our [Privacy Notice](/legal/privacy-notice).

\\* Required fields`,
                    class: "[&_p:first-child]:text-primary [&_p:first-child]:uppercase [&_p:first-child]:tracking-wider [&_p:first-child]:text-sm [&_p:first-child]:font-semibold",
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
                  node: "f75aba3f3",
                  element: HEADING,
                  data: { text: "Business Inquiry Form", class: "mb-4 font-bold", level: "h3", size: "xl" },
                },
                {
                  node: "9b65ec533",
                  element: CONTACT_FORM,
                  data: {
                    entity: "Pwl Inquiry",
                    button_text: "Submit Business Inquiry",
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
      node: "2fe98cc53",
      element: SECTION,
      data: { label: "ExecutiveContacts", class: "py-16 px-4 bg-secondary/25" },
      elements: [
        {
          node: "142bb20b2",
          element: TEXT_BLOCK,
          data: { class: "text-center mb-10 max-w-3xl mx-auto [&_*]:!text-center [&_p]:!text-lg" },
          elements: [
            {
              node: "756f01ed4",
              element: DIV,
              data: {
                tag: "div",
                class: "text-primary uppercase tracking-wider text-sm font-semibold mb-2",
                text: "EXECUTIVE CONTACTS",
              },
            },
            {
              node: "b234747eb",
              element: HEADING,
              data: {
                text: "Connect Directly with Our Leadership Team",
                class: "mb-4 font-bold",
                level: "h2",
                size: "display",
              },
            },
          ],
        },
        {
          node: "884a509b3",
          element: ROW,
          data: { layout: "[50,50]", spacing: 4, class: "max-w-4xl mx-auto" },
          elements: [
            {
              node: "0f40cf21b",
              element: COL,
              data: {},
              elements: [
                {
                  node: "3f3dd0043",
                  element: DIV,
                  data: { tag: "div", class: "text-center p-6" },
                  elements: [
                    {
                      node: "1cfc816fd",
                      element: HEADING,
                      data: { text: "Mercedes Grullon Colon", class: "text-xl font-bold mb-1", level: "h3", size: "xl" },
                    },
                    {
                      node: "e3c857505",
                      element: DIV,
                      data: {
                        tag: "div",
                        class: "text-primary font-semibold text-sm uppercase tracking-wide mb-2",
                        text: "Chief Executive Officer",
                      },
                    },
                    {
                      node: "777ae0bed",
                      element: MARKDOWN,
                      data: {
                        label: "Email",
                        class: "[&_a]:text-primary [&_a]:font-semibold [&_p]:!text-center",
                        value: "[mgrullon@pwl.services](mailto\\:mgrullon@pwl.services)",
                      },
                    },
                  ],
                },
              ],
            },
            {
              node: "4d7c8729e",
              element: COL,
              data: {},
              elements: [
                {
                  node: "9bc81ae1f",
                  element: DIV,
                  data: { tag: "div", class: "text-center p-6" },
                  elements: [
                    {
                      node: "6904096fb",
                      element: HEADING,
                      data: { text: "Haile M. Hernandez", class: "text-xl font-bold mb-1", level: "h3", size: "xl" },
                    },
                    {
                      node: "173db4c15",
                      element: DIV,
                      data: {
                        tag: "div",
                        class: "text-primary font-semibold text-sm uppercase tracking-wide mb-2",
                        text: "President",
                      },
                    },
                    {
                      node: "8fc49dd7a",
                      element: MARKDOWN,
                      data: {
                        label: "Email",
                        class: "[&_a]:text-primary [&_a]:font-semibold [&_p]:!text-center",
                        value: "[hhernandez@pwl.services](mailto\\:hhernandez@pwl.services)",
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
  seo: "{\"title\":\"Contact Primstone | Request a Business Consultation\",\"description\":\"Connect with the Primstone Workforce Logistics executive leadership team to discuss managed workforce and operational solutions for your business.\"}",
});
