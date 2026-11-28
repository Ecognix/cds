const photo = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1400&q=85`;

export const rooms = [
  {
    slug: "architecture-villas",
    title: "Architecture & villa design",
    note: "Structures engineered for permanence",
    intro: "Bold cantilevered forms, panoramic structural glass, and holistic architectural master planning.",
    description: "Great architecture shapes how human beings experience light, proportion, and shelter. We design bespoke residential villas, institutional landmarks, and modern estates that stand as enduring testaments to innovative engineering and aesthetic balance.",
    details: [
      ["Contextual orientation", "Harnessing natural topography, solar angles, and prevailing breezes for passive climate efficiency."],
      ["Structural boldness", "Combining cantilevered volumes, post-tensioned slabs, and steel-reinforced architectural concrete."],
      ["Harmonious indoor-outdoor flow", "Effortless continuity between internal living pavilions, verandas, courtyards, and terraces."],
    ],
    photos: [
      "photo-1613490493576-7fde63acd811",
      "photo-1600585154340-be6161a56a0c",
      "photo-1600596542815-ffad4c1539a9",
      "photo-1512917774080-9991f1c4c750",
      "photo-1600585154526-990dced4db0d",
      "photo-1600573472550-8090b5e0745e",
    ].map(photo),
  },
  {
    slug: "exterior-facades",
    title: "Exterior facades & landscaping",
    note: "First impressions sculpted in stone & light",
    intro: "Parametric facade treatments, weather-resilient cladding, and integrated landscape architecture.",
    description: "The exterior of a building is its dialogue with the world. We specialize in contemporary elevation design, dynamic louvers, textured natural stone cladding, exterior ambient illumination, and bespoke landscape integration that elevate curb appeal to an art form.",
    details: [
      ["Advanced facade cladding", "Utilizing ventilated terracotta panels, HPL sheets, fluted aluminum louvers, and natural basalt."],
      ["Architectural facade lighting", "Dramatic concealed linear LEDs, uplighting fixtures, and grazing illuminations that transform nighttime presence."],
      ["Integrated landscape design", "Curating water features, stone pathways, infinity edge pools, and native botanical landscaping."],
    ],
    photos: [
      "photo-1600585154340-be6161a56a0c",
      "photo-1512917774080-9991f1c4c750",
      "photo-1613490493576-7fde63acd811",
      "photo-1600596542815-ffad4c1539a9",
      "photo-1600566753190-17f0baa2a6c3",
      "photo-1506157786151-b8491531f063",
    ].map(photo),
  },
  {
    slug: "interior-architecture",
    title: "Interior architecture & styling",
    note: "Curated sanctuaries of tactile refinement",
    intro: "Seamless living volumes, bespoke millwork, acoustic warmth, and tailored materiality.",
    description: "Where architecture meets everyday living. Our interior architecture studio conceives refined residential and commercial environments where every sightline, material junction, and custom piece of joinery works in quiet harmony.",
    details: [
      ["Sculptural joinery & millwork", "Precision custom cabinetry, fluted wall treatments, and hidden storage for visual tranquility."],
      ["Layered lighting & acoustics", "Concealed ambient coves, architectural task luminaires, and sound-absorbing acoustic textures."],
      ["Authentic material curation", "Honed Italian marbles, rich oak grains, brushed gunmetal accents, and textured linen fabrics."],
    ],
    photos: [
      "photo-1600210492486-724fe5c67fb0",
      "photo-1618221195710-dd6b41faaea6",
      "photo-1600607687939-ce8a6c25118c",
      "photo-1618219908412-a29a1bb7b86e",
      "photo-1600566753086-00f18fb6b3ea",
      "photo-1497366811353-6870744d04b2",
    ].map(photo),
  },
];
