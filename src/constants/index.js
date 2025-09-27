const flavorlists = [
  {
    name: "Chocolate Milk",
    color: "brown",
    rotation: "md:rotate-[-8deg] rotate-0",
  },
  {
    name: "Stawberry Milk",
    color: "red",
    rotation: "md:rotate-[8deg] rotate-0",
  },
  {
    name: "Cookies & Cream",
    color: "blue",
    rotation: "md:rotate-[-8deg] rotate-0",
  },
  {
    name: "Peanut Butter Chocolate",
    color: "orange",
    rotation: "md:rotate-[8deg] rotate-0",
  },
  {
    name: "Vanilla Milkshake",
    color: "white",
    rotation: "md:rotate-[-8deg] rotate-0",
  },
  {
    name: "Max Chocolate Milk",
    color: "black",
    rotation: "md:rotate-[8deg] rotate-0",
  },
];

const shopFlavorlists = [
  {
    name: "Chocolate Milk",
    color: "brown",
  },
  {
    name: "Strawberry Milk",
    color: "red",
  },
  {
    name: "Cookies & Cream",
    color: "blue",
  },
  {
    name: "Peanut Butter Chocolate",
    color: "orange",
  },
  {
    name: "Vanilla Milkshake",
    color: "white",
  },
  {
    name: "Max Chocolate Milk",
    color: "black",
  }
];

const nutrientLists = [
  { label: "Potassium", amount: "245mg" },
  { label: "Calcium", amount: "500mg" },
  { label: "Vitamin A", amount: "176mcg" },
  { label: "Vitamin D", amount: "5mcg" },
  { label: "Iron", amount: "1mg" },
];

const cards = [
  {
    src: "/videos/f1.mp4",
    rotation: "rotate-z-[-10deg]",
    name: "Madison",
    img: "/images/p1.png",
    translation: "translate-y-[-5%]",
  },
  {
    src: "/videos/f2.mp4",
    rotation: "rotate-z-[4deg]",
    name: "Alexander",
    img: "/images/p2.png",
  },
  {
    src: "/videos/f3.mp4",
    rotation: "rotate-z-[-4deg]",
    name: "Andrew",
    img: "/images/p3.png",
    translation: "translate-y-[-5%]",
  },
  {
    src: "/videos/f4.mp4",
    rotation: "rotate-z-[4deg]",
    name: "Bryan",
    img: "/images/p4.png",
    translation: "translate-y-[5%]",
  },
  {
    src: "/videos/f5.mp4",
    rotation: "rotate-z-[-10deg]",
    name: "Chris",
    img: "/images/p5.png",
  },
  {
    src: "/videos/f6.mp4",
    rotation: "rotate-z-[4deg]",
    name: "Devante",
    img: "/images/p6.png",
    translation: "translate-y-[5%]",
  },
  {
    src: "/videos/f7.mp4",
    rotation: "rotate-z-[-3deg]",
    name: "Melisa",
    img: "/images/p7.png",
    translation: "translate-y-[10%]",
  },
];

const navData = [
  { id: 1, label: "Shop", link: "/shop", img: "/images/nav-shop.png" },
  {
    id: 2,
    label: "Find in Store",
    link: "/find-store",
    img: "/images/nav-find-store.png",
  },
  { id: 3, label: "About Us", link: "/about", img: "/images/nav-about.png" },
  {
    id: 4,
    label: "Tasty Talk",
    link: "tasty-talk",
    img: "/images/nav-tasky.png",
  },
  {
    id: 5,
    label: "Programs",
    link: "/programs",
    img: "/images/nav-program.png",
  },
  {
    id: 6,
    label: "Contact",
    link: "/contact-us",
    img: "/images/nav-contact.png",
  },
];

const heroData = {
  title: "Freaking Delicious",
  subtitle: "Protein + Caffeine",
  description: "A perfect blend of protein and caffeine to fuel your day.",
  buttonText: "Chug a SPYLT",
};

const messageData = {
  firstMessage: "Stir up your fearless past and",
  secondMessage: "your future with every gulp of Perfect Protein",
  fuelUpText: "Fuel Up",
  description:
    "Rev up your rebel spirit and feed the adventure of life with SPYLT, where you’re one chug away from epic nostalgia and fearless fun",
};

const flavorsData = {
  firstTitle: "We have 6",
  middleTitle: "Freaking",
  lastTitle: "Delicious Flavors",
};

const NutritionData = {
  title: "It still does",
  subtitle: "Body Good",
  description:
    "Milk contains a wide array of nutrients, including vitamins, minerals, and protein, and this is lactose free",
};

const BenefitData = {
  paragraph: "Unlock the Advantages:",
  paragraph_br: "Explore the Key Benefits of Choosing SPYLT",
  benefits: [
    {
      title: "Shelf stable",
      color: "#faeade",
      bg: "#c88e64",
      className: "first-title",
      borderColor: "#222123",
    },
    {
      title: "Protein + Caffeine",
      color: "#222123",
      bg: "#faeade",
      className: "second-title",
      borderColor: "#222123",
    },
    {
      title: "Infinitely recyclable",
      color: "#faeade",
      bg: "#7F3B2D",
      className: "third-title",
      borderColor: "#222123",
    },
    {
      title: "Lactose free",
      color: "#2E2D2F",
      bg: "#FED775",
      className: "fourth-title",
      borderColor: "#222123",
    },
  ],
};

const footerData = {
  title: "#CHUGRESPONSIBLY",
  socialLinks: [
    { src: "./images/yt.svg", alt: "YouTube" },
    { src: "./images/insta.svg", alt: "Instagram" },
    { src: "./images/tiktok.svg", alt: "TikTok" },
  ],
  companyLinks: [
    { label: "SPYLT Flavors" },
    { label: "Chug Club" },
    { label: "Student Marketing" },
    { label: "Dairy Dealers" },
    { label: "Company" },
    { label: "Contacts" },
    { label: "Tasty Talk" },
  ],
  newsletterText:
    "Get Exclusive Early Access and Stay Informed About Product Updates, Events, and More!",
  copyright: `Copyright © ${new Date().getFullYear()} SPYLT. All rights reserved.`,
  legalLinks: ["Privacy Policy", "Terms of Service"],
};

const faqData = {
  "Tab 1": [
    {
      question: "Where do you deliver?",
      answer: "SPYLT offers FREE SHIPPING on continental US orders.",
    },
    {
      question: "Can I order SPYLT in Canada?",
      answer:
        "SPYLT orders are only available in the US currently, but It's coming soon.",
    },
    {
      question: "Does SPYLT need to ship cold?",
      answer:
        "SPYLT is shelf stable, meaning we can ship it to you without any refrigeration, or ice packs. Our recommendation is chill it, then chug it! Refrigerate once open!",
    },
    {
      question: "I need SPYLT and I'm not in the US",
      answer: "Currently SPYLT is only available in the US.",
    },
    {
      question: "My SPYLT arrived damaged, now what?",
      answer:
        "If for some reason your received a damaged package, contact us directly so we can help get the issue resolved.",
    },
    {
      question: "Can I buy SPYLT in person?",
      answer:
        "We are currently working our tails off to get this into every retailer across the country, and if its not already, it will be available at a retailer near you shortly.",
    },
  ],
  "Tab 2": [
    {
      question: "Is SPYLT Lactose Free?",
      answer:
        "Dang straight! We wanted to create a freaking delicious chocolate milk that makes you feel like royalty, but without the side effects of putting you on the throne all day.",
    },
    {
      question: "Does SPYLT need to be refrigerated?",
      answer:
        "Nope. SPYLT is shelf stable, meaning we can ship it to you without any refrigeration, or ice packs. It also means you can find it in your local grocery store, possibly on the shelf as well as in the refrigerated section. Our recommendation is chill it, then chug it! Refrigerate once open!",
    },
    {
      question: "Why not almonds or oats?",
      answer:
        "Ummm... Almonds don't have udders, at least not that we are aware of. It's time that you tried Spylt with all of it's naturally occurring vitamins and minerals found in Real Milk. So why milk? Because it tastes freaking good, and it's loaded with what your body needs. So try it, you can thank us later.",
    },
    {
      question: "How can low sugar chocolate milk taste good?",
      answer:
        "Science! We have come a long way with milk. The biggest driver is how we filter our milk, keeping the great taste, while removing so much sugar.",
    },
    {
      question: "Is SPYLT gluten Free?",
      answer:
        "You betcha - Our products are produced in a gluten free facility and all of our ingredients are documented as free from gluten. Of the 9 major food allergens as defined by the FDA, the only present allergen in our product is Milk.",
    },
  ],
};

export {
  flavorlists,
  shopFlavorlists,
  nutrientLists,
  cards,
  navData,
  heroData,
  messageData,
  flavorsData,
  NutritionData,
  BenefitData,
  footerData,
  faqData,
};
