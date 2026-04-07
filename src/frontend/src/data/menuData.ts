import type { MenuSection } from "../types/menu";

export const menuSections: MenuSection[] = [
  {
    id: "chicken",
    label: "Chicken Delicacies",
    emoji: "🍗",
    items: [
      {
        id: "ch1",
        name: "Chicken Curry",
        price: 200,
        category: "chicken",
        description:
          "Tender chicken slow-cooked in aromatic spices and rich masala gravy",
      },
      {
        id: "ch2",
        name: "Chicken Masala",
        price: 250,
        category: "chicken",
        description:
          "Juicy chicken pieces in a bold, fragrant masala sauce with whole spices",
        isSignature: true,
      },
      {
        id: "ch3",
        name: "Chicken Do Pyaja",
        price: 280,
        category: "chicken",
        description:
          "Classic Mughal-style preparation with double onion and layered spice depth",
      },
      {
        id: "ch4",
        name: "Kadai Chicken",
        price: 300,
        category: "chicken",
        description:
          "Sizzling chicken tossed with bell peppers, capsicum, and kadai spice blend",
        isSignature: true,
      },
      {
        id: "ch5",
        name: "Chicken Handi",
        price: 340,
        category: "chicken",
        description:
          "Slow-cooked in a sealed clay pot with cream, cashews, and aromatic whole spices",
      },
      {
        id: "ch6",
        name: "Chicken Bhuna",
        price: 340,
        category: "chicken",
        description:
          "Dry roasted chicken with intensely caramelized spice coating and charred edges",
        isSignature: true,
      },
      {
        id: "ch7",
        name: "Chicken Gharwala",
        price: 320,
        category: "chicken",
        description:
          "Home-style comfort curry with fresh ginger, garlic, and rustic masala blend",
      },
      {
        id: "ch8",
        name: "Chicken Chili",
        price: 240,
        category: "chicken",
        description:
          "Indo-Chinese fusion with crispy chicken tossed in spicy soya-chili glaze",
      },
      {
        id: "ch9",
        name: "Chicken Fry",
        price: 240,
        category: "chicken",
        description:
          "Golden crispy fried chicken marinated in regional spices, served with mint chutney",
      },
    ],
  },
  {
    id: "fish",
    label: "Fish Specialties",
    emoji: "🐟",
    items: [
      {
        id: "fi1",
        name: "Fish Curry",
        price: 240,
        category: "fish",
        description:
          "Fresh fish pieces simmered in tangy tamarind and coconut-spice curry base",
      },
      {
        id: "fi2",
        name: "Fish Masala",
        price: 280,
        category: "fish",
        description:
          "Rich tomato-onion masala with tender fish and fragrant coastal spices",
        isSignature: true,
      },
      {
        id: "fi3",
        name: "Fish Fry",
        price: 280,
        category: "fish",
        description:
          "Crispy spiced fish fry marinated with turmeric, red chili, and lime juice",
      },
    ],
  },
  {
    id: "egg",
    label: "Egg Preparations",
    emoji: "🥚",
    items: [
      {
        id: "eg1",
        name: "Egg Curry",
        price: 130,
        category: "egg",
        description:
          "Boiled eggs nestled in a savory onion-tomato gravy with whole spices",
      },
      {
        id: "eg2",
        name: "Egg Masala",
        price: 150,
        category: "egg",
        description:
          "Eggs in a bold, tangy masala with caramelized onions and fresh coriander",
        isSignature: true,
      },
    ],
  },
  {
    id: "mutton",
    label: "Mutton & Specialty",
    emoji: "🍖",
    items: [
      {
        id: "mu1",
        name: "Kalaji Masala",
        price: 240,
        category: "mutton",
        description:
          "Traditional liver preparation with bold spices and caramelized onion masala",
      },
      {
        id: "mu2",
        name: "Mutton Curry",
        price: 380,
        category: "mutton",
        description:
          "Slow-cooked tender mutton in robust gravy with whole spices and herbs",
        isSignature: true,
      },
      {
        id: "mu3",
        name: "Mutton Masala",
        price: 420,
        category: "mutton",
        description:
          "Rich royal mutton preparation with aromatic dum spices and saffron-touched sauce",
        isSignature: true,
      },
    ],
  },
  {
    id: "roti",
    label: "Breads & Rotis",
    emoji: "🍞",
    items: [
      {
        id: "ro1",
        name: "Chapati",
        price: 8,
        category: "roti",
        description: "Soft whole wheat flatbread freshly made on the tawa",
      },
      {
        id: "ro2",
        name: "Butter Chapati",
        price: 10,
        category: "roti",
        description:
          "Soft tawa-fresh chapati generously finished with golden farm butter",
      },
      {
        id: "ro3",
        name: "Tandoori Roti",
        price: 15,
        category: "roti",
        description:
          "Charred clay-oven roti with slight crisp edges and smoky tandoor aroma",
        isSignature: true,
      },
    ],
  },
];

export const signatureItems = menuSections
  .flatMap((s) => s.items)
  .filter((item) => item.isSignature);
