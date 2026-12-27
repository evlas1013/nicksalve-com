import type { Project, ProjectSection } from '../types';

export const SECTIONS: ProjectSection[] = [
  {
    id: 'sustainability',
    label: 'Sustainability & Values',
    filterLabel: 'Sustainability',
    subtitle: 'Tools built to help you spend with your values.',
    accent: 'teal',
  },
  {
    id: 'film',
    label: 'Filmmaking & Storytelling',
    filterLabel: 'Film & Stories',
    subtitle: 'On-set tools, story generators, web series, and video work.',
    accent: 'orange',
  },
  {
    id: 'maker',
    label: 'Hardware, Maker & Smart Home',
    filterLabel: 'Maker & Hardware',
    subtitle: '3D-printable utilities, connected lights, and custom electronics.',
    accent: 'magenta',
  },
  {
    id: 'games',
    label: 'Games & Interactive',
    filterLabel: 'Games',
    subtitle: 'Multiplayer party nights and early game prototypes.',
    accent: 'teal',
  },
  {
    id: 'creative',
    label: 'Music & Food',
    filterLabel: 'Music & Food',
    subtitle: 'Audio archives, slow-smoked barbecue, and kitchen experiments.',
    accent: 'orange',
  },
  {
    id: 'misc',
    label: 'Utilities & Personal',
    filterLabel: 'Utilities & Personal',
    subtitle: 'One-off practical helpers and personal writing.',
    accent: 'magenta',
  },
];

export const PROJECTS: Project[] = [
  // Sustainability & Values
  {
    title: 'B Corp Marketplace',
    href: 'https://bcorpmarketplace.web.app',
    section: 'sustainability',
    categoryLabel: 'Marketplace · Firebase',
    description:
      'Search products across Certified B Corp brands, compare prices and B Impact scores, and buy directly from the company.',
    searchKeywords:
      'b corp marketplace sustainability ethical shopping certified companies b impact score products',
  },
  {
    title: 'Can I Shop Here?',
    href: 'https://can-i-shop-here.web.app',
    section: 'sustainability',
    categoryLabel: 'Tool · Firebase',
    description:
      'Look up a company and get a values-alignment score based on sustainability, ethics, and the issues you care about.',
    searchKeywords:
      'can i shop here values alignment score sustainability ethics company research',
  },

  // Filmmaking & Storytelling
  {
    title: 'try-catch{films}',
    href: 'https://trycatchfilms.com',
    section: 'film',
    categoryLabel: 'Generator · Film',
    description:
      'Generate randomized short-film premises and constraints, lock slots you like, and download a 4K UHD title slate.',
    searchKeywords:
      'try catch films random film prompt generator constraints 4k uhd title slate movie',
  },
  {
    title: 'Storyclock',
    href: 'https://storyclock.me',
    section: 'film',
    categoryLabel: 'Tool · Writing',
    description:
      'Map story beats around a visual clock face, complete with pilot structure presets like The Good Place and Superstore.',
    searchKeywords:
      'storyclock story clock beat clocker screenwriting structure plot devices',
  },
  {
    title: 'Shot Counter',
    href: './shotcounter/',
    section: 'film',
    categoryLabel: 'Tool · On-set',
    description:
      'A quick on-set clock and shot-size reference covering everything from Extreme Wide and Establishing down to Extreme Closeup.',
    searchKeywords: 'shot counter filmmaking camera framing clock wide closeup',
  },
  {
    title: 'Evlas Productions',
    href: './evlas_films/',
    section: 'film',
    categoryLabel: 'Studio · Video',
    description:
      'Showcase of short films, VFX tests, and production credits linked straight to IMDb and YouTube.',
    searchKeywords: 'evlas productions films visual effects vfx imdb youtube',
  },
  {
    title: "Poseidon's Gate",
    href: './poseidons_gate/',
    section: 'film',
    categoryLabel: 'Web Series · Comedy',
    description:
      'A comedy series about two brothers inheriting their family amusement park — inspired by eight summers working the rides.',
    searchKeywords: 'poseidons gate comedy web series amusement park hunter celler kellington',
  },
  {
    title: 'Strange Days Indeed',
    href: './strangedaysindeed/',
    section: 'film',
    categoryLabel: 'Teaser · Mystery',
    description:
      'A lesson in the paranormal — early teaser splash page for a future strange project.',
    searchKeywords: 'strange days indeed paranormal mystery teaser',
  },

  // Hardware, Maker & Smart Home
  {
    title: 'QR Forge 3D',
    href: 'https://nicksalve.com/qr-forge/',
    section: 'maker',
    categoryLabel: 'App · 3D Printing',
    description:
      'Turn links or Wi-Fi networks into scannable, 3D-printable QR plates with live 3D preview and SVG, STL, and Bambu ZIP exports.',
    searchKeywords: 'qr forge 3d printable plate stl svg bambu wifi maker blender',
  },
  {
    title: 'LIFX Football Sync',
    href: 'https://nicksalve.com/lifx',
    section: 'maker',
    categoryLabel: 'App · Smart Home',
    description:
      'Sync LIFX smart bulbs to live NFL scores across all 32 teams via ESPN, with touchdown flashes and broadcast-delay offset.',
    searchKeywords: 'lifx football sync nfl espn smart lights bulbs touchdown delay',
  },
  {
    title: 'WriteKeys',
    href: 'https://github.com/evlas1013/Control-Box',
    section: 'maker',
    categoryLabel: 'Hardware · Pico',
    description:
      'A custom 20-button Raspberry Pi Pico USB controller box running CircuitPython, paired with a companion key-mapping tool.',
    searchKeywords:
      'writekeys control box raspberry pi pico circuitpython hardware hid keyboard controller',
  },

  // Games & Interactive
  {
    title: 'FITB.FUN',
    href: 'https://fitb.fun',
    section: 'games',
    categoryLabel: 'Party Game · Live',
    description:
      'Fill-in-the-blank party card game built for phones and a shared TV display, complete with room codes and a custom deck editor.',
    searchKeywords: 'fitb fun fill in the blank party card game multiplayer tv deck editor',
  },
  {
    title: 'Roguer Coaster Pro',
    href: './RoguerCoasterPro/',
    section: 'games',
    categoryLabel: 'Prototype · Game',
    description:
      'Early browser theme-park sim prototype juggling cash, guests, nausea, fear, excitement, and operating costs.',
    searchKeywords: 'roguer coaster pro roller coaster amusement park game simulator',
  },

  // Music & Food
  {
    title: 'Music',
    href: 'https://nicksalve.com/music/',
    section: 'creative',
    categoryLabel: 'Archive · 85 Tracks',
    description:
      'Stream and download 85 originals, mashups, live sets, and studio recordings across five collections in the vault.',
    searchKeywords: 'music songs mp3 wav audio archive mashups empire eila empowered bones',
  },
  {
    title: 'Evlas BBQ',
    href: './evlasbbq/',
    section: 'creative',
    categoryLabel: 'Website · Food',
    description:
      'Over a decade of slow-smoked backyard barbecue — brisket, pulled pork, baby back ribs, and homemade sides.',
    searchKeywords: 'evlas bbq barbecue brisket ribs pulled pork food catering',
  },
  {
    title: 'Food From Last Nite',
    href: 'https://nicksalve.com/foodfromlastnite.com/',
    section: 'creative',
    categoryLabel: 'Videos · Cooking',
    description:
      'Two non-chefs attempting recipes on camera — wins, kitchen disasters, and recipes included.',
    searchKeywords: 'food from last nite cooking video recipes mike nick',
  },

  // Utilities & Personal
  {
    title: 'Weather',
    href: './weather/',
    section: 'misc',
    categoryLabel: 'Utility · Weather',
    description:
      'Minimal forecast lookup built around "feels like" temperature in whichever scale your brain thinks in (°F or °C).',
    searchKeywords: 'weather feels like fahrenheit celsius temperature forecast',
  },
  {
    title: 'Rental Car Search',
    href: 'https://nicksalve.com/rateSearch.html',
    section: 'misc',
    categoryLabel: 'Utility · Travel',
    description:
      'Quickly opens 1-, 3-, and 7-day car rental rate searches from PWM to any airport code in one click via Travelocity.',
    searchKeywords: 'rental car search pwm travelocity rates airport travel',
  },
  {
    title: 'Nick With MS',
    href: 'https://nicksalve.com/nickwithms/',
    section: 'misc',
    categoryLabel: 'Blog · Personal',
    description:
      'A candid, sarcastic blog and home base about being diagnosed with Relapsing/Remitting Multiple Sclerosis at 21.',
    searchKeywords: 'nick with ms multiple sclerosis blog comedy personal writing',
  },
];
