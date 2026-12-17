/**
 * Rorang Grow — Editable Website Data & Content Configuration
 * ---------------------------------------------------------------------------
 * Edit this file to update company details, phone numbers, home listings,
 * prices, locations, project media (photos & video clips), and About copy.
 *
 * Guidelines for editing:
 * - Replace bracketed placeholders like "[PHONE NUMBER]" with your real info.
 * - Set `contact.phoneHref` (e.g. "+15551234567") to enable one-tap calling
 *   from all "Call Us" buttons. Leave it as "" while using a placeholder.
 * - Swap photos or short videos by placing files in `assets/images/` or
 *   `assets/media/`, updating the path below, and setting `isPlaceholder: false`.
 */

window.RORANG_GROW_DATA = {
  brand: {
    name: "Rorang Grow",
    tagline: "Real Estate & Home Building",
    logoAlt: "Rorang Grow geometric home and leaf emblem"
  },

  contact: {
    phoneDisplay: "[PHONE NUMBER]",
    // Example when ready: "+15550123456" (digits and optional leading + only)
    phoneHref: "",
    emailDisplay: "[EMAIL ADDRESS]",
    emailHref: "",
    addressDisplay: "[OFFICE OR SITE ADDRESS]",
    serviceAreaDisplay: "[SERVICE AREA / REGION]",
    hoursDisplay: "[OPENING HOURS — e.g. Mon–Sat, 9:00 AM – 6:00 PM]",
    callButtonLabel: "Call Us",
    demoNotice:
      "Prototype mode: Update contact.phoneDisplay and contact.phoneHref in js/site-data.js to enable live calling."
  },

  hero: {
    eyebrow: "Rorang Grow · Real Estate & Home Building",
    headline: "Warm, Lasting Homes Built with Honest Craft.",
    intro:
      "Rorang Grow builds and offers thoughtfully planned residences rooted in natural materials, careful site work, and straightforward communication.",
    primaryCtaLabel: "Explore Our Homes",
    secondaryCtaLabel: "Call Us",
    imageSrc: "assets/images/hero-home.jpg",
    imageAlt:
      "Warm modern residential home with cream lime plaster, natural oak timber, terracotta accents, and deep green garden landscaping",
    isPlaceholderImage: true,
    placeholderCaption: "Prototype Architectural Visual · Replace in js/site-data.js",
    materialNotes: [
      "Natural Timber",
      "Clay & Terracotta",
      "Stone & Lime",
      "Daylight Framing"
    ]
  },

  homes: {
    eyebrow: "Homes",
    heading: "Homes Built & Offered",
    intro:
      "Explore sample home cards below. All names, locations, prices, features, and photos are clearly marked placeholders ready to be updated with your real listings.",
    ctaBannerTitle: "Want to discuss a home or upcoming build?",
    ctaBannerSubtitle:
      "Speak directly with our team or send an enquiry to arrange a conversation.",
    items: [
      {
        id: "home-01",
        name: "[Home Name 01]",
        series: "[Home Style / Series]",
        status: "[Status Placeholder]",
        location: "[Location / Neighbourhood]",
        price: "[Price / Guide Price]",
        imageSrc: "assets/images/home-01.jpg",
        imageAlt:
          "Single-level courtyard home with earth-toned brick, cream plaster, timber eaves, and greenery",
        isPlaceholderImage: true,
        features: [
          "[X Bedrooms · X Bathrooms]",
          "[Floor Area — e.g. X sq. ft.]",
          "[Plot / Lot Size Placeholder]",
          "[Key Materials — Brick & Timber]"
        ],
        summary:
          "[Short home summary placeholder — describe layout, outdoor space, or orientation here.]"
      },
      {
        id: "home-02",
        name: "[Home Name 02]",
        series: "[Home Style / Series]",
        status: "[Status Placeholder]",
        location: "[Location / Neighbourhood]",
        price: "[Price / Guide Price]",
        imageSrc: "assets/images/home-02.jpg",
        imageAlt:
          "Two-story timber and stone family house with deep green standing-seam roof accents and terrace",
        isPlaceholderImage: true,
        features: [
          "[X Bedrooms · X Bathrooms]",
          "[Floor Area — e.g. X sq. ft.]",
          "[Plot / Lot Size Placeholder]",
          "[Key Materials — Cedar & Stone]"
        ],
        summary:
          "[Short home summary placeholder — add room highlights, parking, or garden notes here.]"
      },
      {
        id: "home-03",
        name: "[Home Name 03]",
        series: "[Home Style / Series]",
        status: "[Status Placeholder]",
        location: "[Location / Neighbourhood]",
        price: "[Price / Guide Price]",
        imageSrc: "assets/images/home-03.jpg",
        imageAlt:
          "Bright natural-light living and kitchen interior with timber ceiling beams, cream walls, and stone island",
        isPlaceholderImage: true,
        features: [
          "[X Bedrooms · X Bathrooms]",
          "[Floor Area — e.g. X sq. ft.]",
          "[Plot / Lot Size Placeholder]",
          "[Key Feature — Natural Daylight]"
        ],
        summary:
          "[Short home summary placeholder — customize interior finish details and availability.]"
      }
    ]
  },

  workGallery: {
    eyebrow: "Our Work",
    heading: "Construction Progress, Completed Homes & Materials",
    intro:
      "A visual log for project photos and short video clips. Replace the prototype placeholders below with supplied site photos and MP4/WebM clips in js/site-data.js.",
    filters: [
      { id: "all", label: "All" },
      { id: "progress", label: "Construction Progress" },
      { id: "completed", label: "Completed Homes" },
      { id: "materials", label: "Materials" },
      { id: "video", label: "Video Clips" }
    ],
    items: [
      {
        id: "work-01",
        type: "photo",
        category: "progress",
        categoryLabel: "Construction Progress",
        title: "[Project Site — Structural & Masonry Stage]",
        location: "[Site Location Placeholder]",
        caption:
          "[Replace with a photo and caption detailing framing, foundation, or masonry progress.]",
        mediaSrc: "assets/images/work-construction.jpg",
        posterSrc: "",
        duration: "",
        isPlaceholder: true
      },
      {
        id: "work-02",
        type: "video",
        category: "progress",
        categoryLabel: "Construction Progress",
        title: "[Site Walkthrough — Short Video Clip]",
        location: "[Site Location Placeholder]",
        caption:
          "[Video clip placeholder: add an .mp4 or .webm file in assets/media/ and set mediaSrc to play directly on the site.]",
        // Leave mediaSrc empty to render the replaceable video placeholder slot.
        // Example when supplied: "assets/media/site-walkthrough.mp4"
        mediaSrc: "",
        posterSrc: "assets/images/work-construction.jpg",
        duration: "[0:30 Clip]",
        isPlaceholder: true
      },
      {
        id: "work-03",
        type: "photo",
        category: "completed",
        categoryLabel: "Completed Homes",
        title: "[Completed Residence — Exterior Finish]",
        location: "[Location Placeholder]",
        caption:
          "[Replace with photography of a finished home exterior, landscaping, and facade details.]",
        mediaSrc: "assets/images/home-01.jpg",
        posterSrc: "",
        duration: "",
        isPlaceholder: true
      },
      {
        id: "work-04",
        type: "video",
        category: "completed",
        categoryLabel: "Completed Homes",
        title: "[Finished Home Tour — Short Video Clip]",
        location: "[Location Placeholder]",
        caption:
          "[Video clip placeholder: ideal for a 20–45 second interior walkthrough showing light, proportions, and finishes.]",
        mediaSrc: "",
        posterSrc: "assets/images/home-03.jpg",
        duration: "[0:45 Clip]",
        isPlaceholder: true
      },
      {
        id: "work-05",
        type: "photo",
        category: "materials",
        categoryLabel: "Materials",
        title: "[Material Study — Timber, Clay Brick & Stone]",
        location: "[Material Specification Placeholder]",
        caption:
          "[Show the natural materials used across Rorang Grow homes — hardwood, terracotta, limestone, and hardware.]",
        mediaSrc: "assets/images/work-materials.jpg",
        posterSrc: "",
        duration: "",
        isPlaceholder: true
      },
      {
        id: "work-06",
        type: "photo",
        category: "materials",
        categoryLabel: "Materials",
        title: "[Interior Craft — Joinery, Plaster & Daylight]",
        location: "[Finish Specification Placeholder]",
        caption:
          "[Replace with close-up craftsmanship photos of interior surfaces, cabinetry, and window detailing.]",
        mediaSrc: "assets/images/home-03.jpg",
        posterSrc: "",
        duration: "",
        isPlaceholder: true
      }
    ]
  },

  about: {
    eyebrow: "About Rorang Grow",
    heading: "Grounded in Real Estate and Careful Home Building",
    summary:
      "Rorang Grow is a real estate and home-building company dedicated to building welcoming, well-crafted homes with natural materials and clear, dependable communication.",
    editableNote:
      "[Company Story Placeholder: Add your own background, team introduction, and regional focus here in js/site-data.js without relying on generic templates.]",
    pillars: [
      {
        title: "Residential Home Building",
        description:
          "Homes designed for practical everyday living, balanced proportions, and comfortable natural light."
      },
      {
        title: "Honest Material Selection",
        description:
          "Warm timber, brick, natural stone, and breathable finishes chosen for durability and character."
      },
      {
        title: "Clear Customer Guidance",
        description:
          "Direct conversations around available homes, project stages, and enquiries from first call onward."
      }
    ],
    profileFields: [
      { label: "Company", value: "Rorang Grow" },
      { label: "Focus", value: "Real Estate & Home Building" },
      { label: "Service Area", value: "[SERVICE AREA / CITY]" },
      { label: "Established", value: "[YEAR ESTABLISHED — Optional]" },
      { label: "Registration", value: "[LICENSE / REGISTRATION — Optional]" }
    ]
  },

  contactSection: {
    eyebrow: "Contact",
    heading: "Get in Touch With Rorang Grow",
    intro:
      "Have questions about a listed home, upcoming availability, or our construction materials? Call us directly or leave a message below.",
    formTitle: "Send an Enquiry",
    formSubtitle:
      "Fill in your name, phone number, and message. This prototype shows an immediate demo confirmation upon submission.",
    demoDisclaimer:
      "Prototype Demo: Your enquiry was validated and formatted locally. No data was sent to a server — connect a form endpoint or email handler before launch."
  },

  footer: {
    note:
      "Prototype website for Rorang Grow. All company details, listings, prices, locations, and media placeholders are editable in js/site-data.js.",
    copyrightPlaceholder: "© [YEAR] Rorang Grow. All rights reserved."
  }
};
