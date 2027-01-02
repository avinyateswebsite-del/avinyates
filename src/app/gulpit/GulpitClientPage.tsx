"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/navigation/Navbar";
import { useTranslation } from "@/i18n/LanguageContext";
import {
  Play,
  ArrowRight,
  X,
  ChevronLeft,
  ChevronRight,
  Leaf,
  Shield,
  Droplets,
  CheckCircle2,
  Sparkles,
  Utensils,
  Eye
} from "lucide-react";

interface FlavourItem {
  id: string;
  name: string;
  tag: string;
  packSize: string;
  category: "savoury" | "fruit";
  desc: string;
  image: string;
  ingredients: string;
  pairings: string;
  accent: string;
}

export default function GulpitPage() {
  const { t, languageConfig } = useTranslation();
  const [selectedFlavour, setSelectedFlavour] = useState<FlavourItem | null>(null);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);

  // Format 01: All 10 Official 310g Gulpit Squeeze Bottles
  const flavours: FlavourItem[] = [
    // Row 1: Savoury Collection (310 g)
    {
      id: "coconut-chilli",
      name: "Coconut Chilli Chutney",
      tag: "INDIAN-INSPIRED",
      packSize: "310 g",
      category: "savoury",
      desc: "A refreshing blend of grated coconut, green chilli and curry leaf.",
      image: "/brands/gulpit/coconut_chilli_chutney.png",
      ingredients: "Fresh Coconut, Green Chilli, Curry Leaf, Pure Rice Bran Oil",
      pairings: "Dosa, idli, wraps, savoury rolls and dipping platters",
      accent: "#00BFFF",
    },
    {
      id: "smoky-tomato",
      name: "Smoky Tomato Relish",
      tag: "WESTERN-INSPIRED",
      packSize: "310 g",
      category: "savoury",
      desc: "Rich tomatoes, shallots and a hint of smoked paprika.",
      image: "/brands/gulpit/smoky_tomato_relish.png",
      ingredients: "Vine Tomatoes, Shallots, Smoked Paprika, Crushed Herbs",
      pairings: "Burgers, toasties, grilled sandwiches and barbecue skewers",
      accent: "#ef4444",
    },
    {
      id: "miso-garlic",
      name: "Miso Ginger Garlic",
      tag: "JAPANESE-INSPIRED",
      packSize: "310 g",
      category: "savoury",
      desc: "A bold umami blend with ginger, garlic and miso.",
      image: "/brands/gulpit/miso_ginger_garlic.png",
      ingredients: "Ginger, Garlic, Curry Leaf, Fermented Miso, Roasted Seeds",
      pairings: "Noodles, rice bowls, stir-fries, dim sums and dumplings",
      accent: "#eab308",
    },
    {
      id: "mint-thulasi",
      name: "Mint & Thulasi Chutney",
      tag: "INDIAN HERBS",
      packSize: "310 g",
      category: "savoury",
      desc: "A fresh, herby classic with mint and thulasi.",
      image: "/brands/gulpit/mint_thulasi_chutney.png",
      ingredients: "Fresh Mint, Coriander, Sacred Thulasi, Lemon Extract",
      pairings: "Savoury bites, samosas, grain bowls and sharing platters",
      accent: "#22c55e",
    },
    {
      id: "gochujang-onion",
      name: "Gochujang Onion",
      tag: "KOREAN-INSPIRED",
      packSize: "310 g",
      category: "savoury",
      desc: "Spicy Korean-inspired roasted onion spread.",
      image: "/brands/gulpit/gochujang_onion.png",
      ingredients: "Roasted Onion, Bird's Eye Chilli, Fermented Gochujang",
      pairings: "Bibimbap, bowls, grilled sandwiches and pan-fried bites",
      accent: "#f97316",
    },

    // Row 2: Fruit Fusion & Exotic Collection (310 g)
    {
      id: "schezwan-mango",
      name: "Schezwan Mango",
      tag: "SWEET MEETS HEAT",
      packSize: "310 g",
      category: "fruit",
      desc: "Sweet mango with a fiery kick of garlic and ginger.",
      image: "/brands/gulpit/schezwan_mango.png",
      ingredients: "Alphonso Mango Nectar, Sichuan Pepper, Garlic, Fresh Ginger",
      pairings: "Noodles, wraps, savoury spring rolls and dipping platters",
      accent: "#fb923c",
    },
    {
      id: "pina-colada",
      name: "Tropical Pina Colada",
      tag: "TROPICAL BLISS",
      packSize: "310 g",
      category: "fruit",
      desc: "Sun-ripened pineapple & creamy coconut bliss.",
      image: "/brands/gulpit/tropical_pina_colada.png",
      ingredients: "Queen Pineapple Pulp, Tender Coconut Nectar, Citrus",
      pairings: "Toast, waffles, breakfast grain bowls and fruit pancakes",
      accent: "#facc15",
    },
    {
      id: "tender-coconut-chilli",
      name: "Tender Coconut Chilli",
      tag: "CREAMY WARMTH",
      packSize: "310 g",
      category: "fruit",
      desc: "Creamy coconut pulp touched with mild green chilli warmth.",
      image: "/brands/gulpit/tender_coconut_chilli.png",
      ingredients: "Tender Coconut Pulp, Mild Green Chilli, Rock Salt",
      pairings: "Savoury platters, artisan crackers, cheese and warm sourdough",
      accent: "#38bdf8",
    },
    {
      id: "tandoori-jackfruit",
      name: "Tandoori BBQ Jackfruit",
      tag: "SMOKY FUSION",
      packSize: "310 g",
      category: "fruit",
      desc: "Smoky tandoori spices with tender jackfruit.",
      image: "/brands/gulpit/tandoori_jackfruit.png",
      ingredients: "Raw Village Jackfruit, Tandoori BBQ Spices, Smoked Herbs",
      pairings: "Wraps, vegan sliders, burgers and flame-grilled skewers",
      accent: "#f87171",
    },
    {
      id: "gochujang-banana",
      name: "Korean Gochujang Banana",
      tag: "KOREAN FUSION",
      packSize: "310 g",
      category: "fruit",
      desc: "Caramelized banana with fermented Korean red chilli.",
      image: "/brands/gulpit/gochujang_banana.png",
      ingredients: "Caramelized Banana, Fermented Red Chilli Paste, Sesame",
      pairings: "Grain bowls, savory waffles and sweet-heat dipping",
      accent: "#fbbf24",
    },
  ];

  // Format 02: All 10 Compact 100ml (3.4 FL OZ) Squeeze Tubes
  const tubes100ml: FlavourItem[] = [
    // Row 1: Savoury Spreads (100 ml / 3.4 fl oz)
    {
      id: "tube-gochujang-onion",
      name: "Gochujang Onion",
      tag: "KOREAN-INSPIRED",
      packSize: "100 ml • 3.4 fl oz",
      category: "savoury",
      desc: "Compact squeeze tube of spicy Korean-inspired roasted onion spread.",
      image: "/brands/gulpit/tubes_100ml/gochujang_onion_100ml_v2.png",
      ingredients: "Roasted Onion, Bird's Eye Chilli, Fermented Gochujang, Pure Rice Bran Oil",
      pairings: "Travel wraps, sandwiches, rice bowls and quick savoury dips",
      accent: "#f97316",
    },
    {
      id: "tube-miso-garlic",
      name: "Miso Ginger Garlic",
      tag: "JAPANESE-INSPIRED",
      packSize: "100 ml • 3.4 fl oz",
      category: "savoury",
      desc: "Rich Japanese-inspired umami ginger, garlic, curry leaf and miso spread.",
      image: "/brands/gulpit/tubes_100ml/miso_ginger_garlic_100ml_v2.png",
      ingredients: "Ginger, Garlic, Curry Leaf, Fermented Miso, Pure Rice Bran Oil",
      pairings: "Noodles, lunchbox bowls, dumplings and stir-fry wraps",
      accent: "#eab308",
    },
    {
      id: "tube-mint-thulasi",
      name: "Mint & Thulasi Chutney",
      tag: "INDIAN-INSPIRED",
      packSize: "100 ml • 3.4 fl oz",
      category: "savoury",
      desc: "Refreshing garden mint, coriander and sacred thulasi savoury spread.",
      image: "/brands/gulpit/tubes_100ml/mint_thulasi_chutney_100ml_v2.png",
      ingredients: "Fresh Mint, Coriander, Sacred Thulasi, Pure Rice Bran Oil",
      pairings: "Samosas, tiffin rolls, parathas and on-the-go snacks",
      accent: "#22c55e",
    },
    {
      id: "tube-bbq-tomato",
      name: "BBQ Tomato Chutney",
      tag: "INDIAN-INSPIRED",
      packSize: "100 ml • 3.4 fl oz",
      category: "savoury",
      desc: "Smoky Indian-inspired vine tomato, onion and aromatic spice chutney.",
      image: "/brands/gulpit/tubes_100ml/bbq_tomato_chutney_100ml_v2.png",
      ingredients: "Vine Tomato, Roasted Onion, Aromatic Spices, Pure Rice Bran Oil",
      pairings: "Burgers, grilled toasties, rolls and crispy snacks",
      accent: "#ef4444",
    },
    {
      id: "tube-coconut-brahmi",
      name: "Tender Coconut & Brahmi Chutney",
      tag: "INDIAN-INSPIRED",
      packSize: "100 ml • 3.4 fl oz",
      category: "savoury",
      desc: "Nourishing tender coconut blended with memory-boosting brahmi and green chilli.",
      image: "/brands/gulpit/tubes_100ml/tender_coconut_brahmi_100ml_v2.png",
      ingredients: "Tender Coconut, Fresh Brahmi Leaves, Green Chilli, Pure Rice Bran Oil",
      pairings: "Dosa, idli, millet wraps, crackers and wholesome breakfast plates",
      accent: "#14b8a6",
    },

    // Row 2: Fruit & Fusion Spreads (100 ml / 3.4 fl oz)
    {
      id: "tube-pina-colada",
      name: "Tropical Pina Colada",
      tag: "FRUIT SPREAD",
      packSize: "100 ml • 3.4 fl oz",
      category: "fruit",
      desc: "Sun-ripened pineapple, creamy coconut and coconut blossom spread.",
      image: "/brands/gulpit/tubes_100ml/tropical_pina_colada_100ml_v2.png",
      ingredients: "Queen Pineapple, Coconut Pulp, Coconut Blossom Nectar",
      pairings: "Toast, travel pancakes, croissants and fruit bowls",
      accent: "#facc15",
    },
    {
      id: "tube-tender-coconut-chilli",
      name: "Tender Coconut Chilli",
      tag: "CREAMY & SPICY SPREAD",
      packSize: "100 ml • 3.4 fl oz",
      category: "fruit",
      desc: "Silky tender coconut balanced with vibrant red chilli warmth.",
      image: "/brands/gulpit/tubes_100ml/tender_coconut_chilli_100ml_v2.png",
      ingredients: "Tender Coconut Pulp, Red Chilli, Natural Sea Salt",
      pairings: "Artisan crackers, sandwiches, cheese boards and wraps",
      accent: "#38bdf8",
    },
    {
      id: "tube-tandoori-jackfruit",
      name: "Tandoori BBQ Jackfruit",
      tag: "SMOKY & SAVOURY SPREAD",
      packSize: "100 ml • 3.4 fl oz",
      category: "fruit",
      desc: "Tender jackfruit infused with smoky paprika and bold tandoori spices.",
      image: "/brands/gulpit/tubes_100ml/tandoori_jackfruit_100ml_v2.png",
      ingredients: "Jackfruit, Tandoori Spices, Smoked Paprika, Pure Rice Bran Oil",
      pairings: "Sliders, flatbreads, wraps and grilled picnic bites",
      accent: "#f97316",
    },
    {
      id: "tube-schezwan-mango",
      name: "Schezwan Mango",
      tag: "SWEET & FIERY DIP",
      packSize: "100 ml • 3.4 fl oz",
      category: "fruit",
      desc: "Ripe mango sweetness meets fiery chilli, garlic and fresh ginger.",
      image: "/brands/gulpit/tubes_100ml/schezwan_mango_100ml_v2.png",
      ingredients: "Alphonso Mango, Red Chilli, Garlic, Fresh Ginger",
      pairings: "Spring rolls, Snackys chips, momos and crispy wraps",
      accent: "#fb923c",
    },
    {
      id: "tube-gochujang-banana",
      name: "Korean-Style Gochujang Banana",
      tag: "SWEET & SAVOURY CHILLI DIP",
      packSize: "100 ml • 3.4 fl oz",
      category: "fruit",
      desc: "Sweet banana paired with fermented Korean gochujang and roasted garlic.",
      image: "/brands/gulpit/tubes_100ml/gochujang_banana_100ml_v2.png",
      ingredients: "Ripe Banana, Fermented Gochujang, Garlic, Sesame",
      pairings: "Savoury waffles, toasties, grain bowls and dipping snacks",
      accent: "#e11d48",
    },
  ];

  // Format 03: All 10 Economy Pack Spout Pouches (15 g • ₹10)
  const economy15g: FlavourItem[] = [
    {
      id: "econ-coconut-chilli",
      name: "Coconut Chilli Chutney",
      tag: "ECONOMY PACK • ₹10",
      packSize: "15 g • ₹10",
      category: "savoury",
      desc: "Pocket-friendly 15 g spout pouch of grated coconut, green chilli and curry leaf.",
      image: "/brands/gulpit/economy_15g/coconut_chilli_15g.png",
      ingredients: "Fresh Coconut, Green Chilli, Curry Leaf, Pure Rice Bran Oil",
      pairings: "Dosa, idli, wraps, savoury rolls and dipping platters",
      accent: "#00BFFF",
    },
    {
      id: "econ-smoky-tomato",
      name: "Smoky Tomato Relish",
      tag: "ECONOMY PACK • ₹10",
      packSize: "15 g • ₹10",
      category: "savoury",
      desc: "15 g spout pouch of rich tomatoes, shallots and smoked paprika.",
      image: "/brands/gulpit/economy_15g/smoky_tomato_15g.png",
      ingredients: "Vine Tomatoes, Shallots, Smoked Paprika, Crushed Herbs",
      pairings: "Burgers, toasties, grilled sandwiches and barbecue skewers",
      accent: "#ef4444",
    },
    {
      id: "econ-miso-garlic",
      name: "Miso Ginger Garlic",
      tag: "ECONOMY PACK • ₹10",
      packSize: "15 g • ₹10",
      category: "savoury",
      desc: "15 g spout pouch of bold umami ginger, garlic, curry leaf and miso.",
      image: "/brands/gulpit/economy_15g/miso_ginger_garlic_15g.png",
      ingredients: "Ginger, Garlic, Curry Leaf, Fermented Miso, Pure Rice Bran Oil",
      pairings: "Noodles, rice bowls, stir-fries and dim sums",
      accent: "#eab308",
    },
    {
      id: "econ-mint-thulasi",
      name: "Mint & Thulasi Chutney",
      tag: "ECONOMY PACK • ₹10",
      packSize: "15 g • ₹10",
      category: "savoury",
      desc: "15 g spout pouch of fresh mint, coriander and sacred thulasi.",
      image: "/brands/gulpit/economy_15g/mint_thulasi_15g.png",
      ingredients: "Fresh Mint, Coriander, Sacred Thulasi, Pure Rice Bran Oil",
      pairings: "Samosas, tiffin rolls, parathas and on-the-go snacks",
      accent: "#22c55e",
    },
    {
      id: "econ-gochujang-onion",
      name: "Gochujang Onion",
      tag: "ECONOMY PACK • ₹10",
      packSize: "15 g • ₹10",
      category: "savoury",
      desc: "15 g spout pouch of spicy Korean-inspired roasted onion spread.",
      image: "/brands/gulpit/economy_15g/gochujang_onion_15g.png",
      ingredients: "Roasted Onion, Bird's Eye Chilli, Fermented Gochujang, Pure Rice Bran Oil",
      pairings: "Bibimbap, bowls, grilled sandwiches and wraps",
      accent: "#f97316",
    },
    {
      id: "econ-schezwan-mango",
      name: "Schezwan Mango",
      tag: "ECONOMY PACK • ₹10",
      packSize: "15 g • ₹10",
      category: "fruit",
      desc: "15 g spout pouch of sweet Alphonso mango with fiery chilli, garlic and ginger.",
      image: "/brands/gulpit/economy_15g/schezwan_mango_15g.png",
      ingredients: "Alphonso Mango, Red Chilli, Garlic, Fresh Ginger",
      pairings: "Spring rolls, Snackys chips, momos and crispy wraps",
      accent: "#fb923c",
    },
    {
      id: "econ-pina-colada",
      name: "Tropical Pina Colada",
      tag: "ECONOMY PACK • ₹10",
      packSize: "15 g • ₹10",
      category: "fruit",
      desc: "15 g spout pouch of sun-ripened pineapple, coconut and coconut blossom.",
      image: "/brands/gulpit/economy_15g/tropical_pina_colada_15g.png",
      ingredients: "Queen Pineapple, Coconut Pulp, Coconut Blossom Nectar",
      pairings: "Toast, travel pancakes, croissants and fruit bowls",
      accent: "#facc15",
    },
    {
      id: "econ-tender-coconut-chilli",
      name: "Tender Coconut Chilli",
      tag: "ECONOMY PACK • ₹10",
      packSize: "15 g • ₹10",
      category: "fruit",
      desc: "15 g spout pouch of creamy tender coconut with red chilli warmth.",
      image: "/brands/gulpit/economy_15g/tender_coconut_chilli_15g.png",
      ingredients: "Tender Coconut Pulp, Red Chilli, Natural Sea Salt",
      pairings: "Artisan crackers, sandwiches, cheese boards and wraps",
      accent: "#38bdf8",
    },
    {
      id: "econ-tandoori-jackfruit",
      name: "Tandoori BBQ Jackfruit",
      tag: "ECONOMY PACK • ₹10",
      packSize: "15 g • ₹10",
      category: "fruit",
      desc: "15 g spout pouch of smoky tandoori spices with tender jackfruit.",
      image: "/brands/gulpit/economy_15g/tandoori_jackfruit_15g.png",
      ingredients: "Jackfruit, Tandoori Spices, Smoked Paprika, Pure Rice Bran Oil",
      pairings: "Sliders, flatbreads, wraps and grilled picnic bites",
      accent: "#f87171",
    },
    {
      id: "econ-gochujang-banana",
      name: "Korean-Style Gochujang Banana",
      tag: "ECONOMY PACK • ₹10",
      packSize: "15 g • ₹10",
      category: "fruit",
      desc: "15 g spout pouch of sweet banana with fermented Korean gochujang.",
      image: "/brands/gulpit/economy_15g/gochujang_banana_15g.png",
      ingredients: "Ripe Banana, Fermented Gochujang, Garlic, Sesame",
      pairings: "Savoury waffles, toasties, grain bowls and dipping snacks",
      accent: "#e11d48",
    },
  ];

  // Format 04: All 10 HORECA Pack Sachets (9 g)
  const horeca9g: FlavourItem[] = [
    {
      id: "horeca-coconut-chilli",
      name: "Coconut Chilli Chutney",
      tag: "HORECA PACK",
      packSize: "9 g Sachet",
      category: "savoury",
      desc: "Single-serve 9 g HORECA sachet of grated coconut, green chilli and curry leaf.",
      image: "/brands/gulpit/horeca_9g/coconut_chilli_9g.png",
      ingredients: "Fresh Coconut, Green Chilli, Curry Leaf, Pure Rice Bran Oil",
      pairings: "Hotels, restaurants, catering, airlines and QSR trays",
      accent: "#00BFFF",
    },
    {
      id: "horeca-smoky-tomato",
      name: "Smoky Tomato Relish",
      tag: "HORECA PACK",
      packSize: "9 g Sachet",
      category: "savoury",
      desc: "Single-serve 9 g HORECA sachet of rich tomatoes, shallots and smoked paprika.",
      image: "/brands/gulpit/horeca_9g/smoky_tomato_9g.png",
      ingredients: "Vine Tomatoes, Shallots, Smoked Paprika, Crushed Herbs",
      pairings: "Burgers, fries, QSR combos and room service platters",
      accent: "#ef4444",
    },
    {
      id: "horeca-miso-garlic",
      name: "Miso Ginger Garlic",
      tag: "HORECA PACK",
      packSize: "9 g Sachet",
      category: "savoury",
      desc: "Single-serve 9 g HORECA sachet of umami ginger, garlic and fermented miso.",
      image: "/brands/gulpit/horeca_9g/miso_ginger_garlic_9g.png",
      ingredients: "Ginger, Garlic, Curry Leaf, Fermented Miso, Pure Rice Bran Oil",
      pairings: "Asian QSRs, cloud kitchens, noodle boxes and dim sums",
      accent: "#eab308",
    },
    {
      id: "horeca-mint-thulasi",
      name: "Mint & Thulasi Chutney",
      tag: "HORECA PACK",
      packSize: "9 g Sachet",
      category: "savoury",
      desc: "Single-serve 9 g HORECA sachet of fresh mint, coriander and sacred thulasi.",
      image: "/brands/gulpit/horeca_9g/mint_thulasi_9g.png",
      ingredients: "Fresh Mint, Coriander, Sacred Thulasi, Pure Rice Bran Oil",
      pairings: "Catering, railway/airline meals, tiffins and snack boxes",
      accent: "#22c55e",
    },
    {
      id: "horeca-gochujang-onion",
      name: "Gochujang Onion",
      tag: "HORECA PACK",
      packSize: "9 g Sachet",
      category: "savoury",
      desc: "Single-serve 9 g HORECA sachet of spicy Korean-inspired roasted onion.",
      image: "/brands/gulpit/horeca_9g/gochujang_onion_9g.png",
      ingredients: "Roasted Onion, Bird's Eye Chilli, Fermented Gochujang, Pure Rice Bran Oil",
      pairings: "QSR wraps, sandwiches, bowls and takeaway boxes",
      accent: "#f97316",
    },
    {
      id: "horeca-schezwan-mango",
      name: "Schezwan Mango",
      tag: "HORECA PACK",
      packSize: "9 g Sachet",
      category: "fruit",
      desc: "Single-serve 9 g HORECA sachet of sweet mango with fiery garlic and ginger.",
      image: "/brands/gulpit/horeca_9g/schezwan_mango_9g.png",
      ingredients: "Alphonso Mango, Red Chilli, Garlic, Fresh Ginger",
      pairings: "Appetizer platters, momos, spring rolls and takeaway combos",
      accent: "#fb923c",
    },
    {
      id: "horeca-pina-colada",
      name: "Tropical Pina Colada",
      tag: "HORECA PACK",
      packSize: "9 g Sachet",
      category: "fruit",
      desc: "Single-serve 9 g HORECA sachet of sun-ripened pineapple and coconut.",
      image: "/brands/gulpit/horeca_9g/tropical_pina_colada_9g.png",
      ingredients: "Queen Pineapple, Coconut Pulp, Coconut Blossom Nectar",
      pairings: "Hotel breakfast buffets, airline trays and bakery boxes",
      accent: "#facc15",
    },
    {
      id: "horeca-tender-coconut-chilli",
      name: "Tender Coconut Chilli",
      tag: "HORECA PACK",
      packSize: "9 g Sachet",
      category: "fruit",
      desc: "Single-serve 9 g HORECA sachet of creamy coconut with mild chilli warmth.",
      image: "/brands/gulpit/horeca_9g/tender_coconut_chilli_9g.png",
      ingredients: "Tender Coconut Pulp, Red Chilli, Natural Sea Salt",
      pairings: "Hospitality platters, sandwiches and gourmet snack boxes",
      accent: "#38bdf8",
    },
    {
      id: "horeca-tandoori-jackfruit",
      name: "Tandoori BBQ Jackfruit",
      tag: "HORECA PACK",
      packSize: "9 g Sachet",
      category: "fruit",
      desc: "Single-serve 9 g HORECA sachet of smoky tandoori spices and jackfruit.",
      image: "/brands/gulpit/horeca_9g/tandoori_jackfruit_9g.png",
      ingredients: "Jackfruit, Tandoori Spices, Smoked Paprika, Pure Rice Bran Oil",
      pairings: "QSR burgers, wraps, skewers and catering trays",
      accent: "#f87171",
    },
    {
      id: "horeca-gochujang-banana",
      name: "Korean-Style Gochujang Banana",
      tag: "HORECA PACK",
      packSize: "9 g Sachet",
      category: "fruit",
      desc: "Single-serve 9 g HORECA sachet of sweet banana with fermented gochujang.",
      image: "/brands/gulpit/horeca_9g/gochujang_banana_9g.png",
      ingredients: "Ripe Banana, Fermented Gochujang, Garlic, Sesame",
      pairings: "Cafés, waffles, takeaway bowls and dipping combos",
      accent: "#e11d48",
    },
  ];

  return (
    <div
      className="relative min-h-screen bg-black text-white selection:bg-cyan-500/30 selection:text-white select-none overflow-x-hidden"
      style={languageConfig.fontFamily ? { fontFamily: languageConfig.fontFamily } : undefined}
    >
      {/* Fixed Diagonal Milky Way Starfield Background */}
      <div className="fixed inset-0 w-full h-full pointer-events-none z-0 overflow-hidden">
        <Image
          src="/starfield.png"
          alt="Diagonal Milky Way Starfield"
          fill
          priority
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/85" />
      </div>

      {/* Global Navbar */}
      <Navbar currentPath="/gulpit" />

      {/* Main Container */}
      <main className="relative z-10 pt-28 sm:pt-36 lg:pt-40 max-w-[1580px] mx-auto w-full px-6 sm:px-10 md:px-12 lg:px-16 xl:px-20">
        {/* ========================================================================= */}
        {/* SECTION 1: HERO (Pure Flavour. No Compromise.) */}
        {/* ========================================================================= */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center min-h-[75vh] mb-24 sm:mb-32">
          {/* Left Column: Headline, Subtext, Badges & CTA */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            {/* Eyebrow */}
            <div className="flex items-center gap-2 mb-4">
              <span className="w-2 h-2 rounded-full bg-[#00BFFF] shadow-[0_0_8px_#00BFFF]" />
              <span
                className="text-xs sm:text-sm font-semibold tracking-[0.28em] text-neutral-300 uppercase"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                {t.gulpit.eyebrow}
              </span>
            </div>

            {/* Official GULPIT® Logo */}
            <div className="relative w-44 sm:w-52 md:w-60 aspect-[1645/548] mb-5">
              <Image
                src="/brands/gulpit/gulpit_logo.png"
                alt="GULPIT® — Spread Happiness"
                fill
                priority
                sizes="(max-width: 640px) 176px, 240px"
                className="object-contain object-left drop-shadow-[0_4px_16px_rgba(0,0,0,0.95)]"
              />
            </div>

            {/* Main Headline */}
            <h1
              className="text-5xl sm:text-6xl md:text-7xl lg:text-[76px] font-bold text-white tracking-tight leading-[1.05] drop-shadow-[0_2px_25px_rgba(0,0,0,0.95)]"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              {t.gulpit.heroTitle1}<br />
              {t.gulpit.heroTitle2}<br />
              <span className="text-[#00BFFF] drop-shadow-[0_0_35px_rgba(0,191,255,0.6)]">
                {t.gulpit.heroHighlight}
              </span>
            </h1>

            {/* Subtitle */}
            <p className="mt-6 text-sm sm:text-base md:text-[17px] text-neutral-300 font-light max-w-xl leading-relaxed drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
              {t.gulpit.heroSubtitle}
            </p>

            {/* 3 Value Pillars Badges matching template */}
            <div className="flex flex-wrap items-center gap-6 sm:gap-8 my-8 text-xs sm:text-sm text-neutral-300 font-light">
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-full bg-[#00BFFF]/10 border border-[#00BFFF]/30 flex items-center justify-center text-[#00BFFF]">
                  <Leaf className="w-3.5 h-3.5" />
                </div>
                <span>{t.gulpit.badgeNatural}</span>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-full bg-[#00BFFF]/10 border border-[#00BFFF]/30 flex items-center justify-center text-[#00BFFF]">
                  <Shield className="w-3.5 h-3.5" />
                </div>
                <span>{t.gulpit.badgePreservatives}</span>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-full bg-[#00BFFF]/10 border border-[#00BFFF]/30 flex items-center justify-center text-[#00BFFF]">
                  <Droplets className="w-3.5 h-3.5" />
                </div>
                <span>{t.gulpit.badgeClean}</span>
              </div>
            </div>

            {/* CTA Button */}
            <div>
              <a
                href="#flavours"
                className="inline-flex items-center gap-3 px-8 py-3.5 rounded-full border border-[#00BFFF]/70 hover:border-[#00BFFF] bg-black/40 hover:bg-[#00BFFF]/10 text-xs sm:text-sm text-white font-medium tracking-wide transition-all duration-300 group shadow-xl shadow-black/80"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                <span>{t.gulpit.exploreFlavours}</span>
                <ArrowRight className="w-4 h-4 text-[#00BFFF] transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </div>
          </div>

          {/* Right Column: Gulpit Tropical Collection Hero Visual */}
          <div className="lg:col-span-6 relative flex flex-col items-center justify-end">
            {/* Ambient Cyan Base Glow */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-4/5 h-20 bg-[#00BFFF]/20 rounded-full blur-3xl pointer-events-none" />

            {/* High-res 5-Bottle Collection (Seamless Transparent PNG, Box-less) */}
            <div className="relative w-full aspect-[16/9] max-w-[680px]">
              <Image
                src="/brands/gulpit/gulpit_tropical_collection.png"
                alt="Gulpit Tropical Sauce Collection"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-contain object-bottom drop-shadow-[0_25px_45px_rgba(0,0,0,0.95)] hover:scale-[1.03] transition-transform duration-500"
              />
            </div>

            {/* Glossy Floor Reflection for Seamless Depth */}
            <div className="relative w-full h-12 sm:h-16 -mt-1 overflow-hidden opacity-25 scale-y-[-1] pointer-events-none [mask-image:linear-gradient(to_bottom,black_10%,transparent_85%)] blur-[0.6px]">
              <div className="relative w-full aspect-[16/9] max-w-[680px] mx-auto">
                <Image
                  src="/brands/gulpit/gulpit_tropical_collection.png"
                  alt="Gulpit Floor Reflection"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-contain object-bottom"
                />
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* SECTION 2: OUR PROCESS & VIDEO SHOWCASE */}
        {/* (Dummy video space with play icon as explicitly requested by user) */}
        {/* ========================================================================= */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center mb-28 sm:mb-36">
          {/* Left Column: Process Highlights */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            {/* Eyebrow */}
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2 h-2 rounded-full bg-[#00BFFF] shadow-[0_0_8px_#00BFFF]" />
              <span
                className="text-xs font-semibold tracking-[0.28em] text-neutral-300 uppercase"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                {t.gulpit.processEyebrow}
              </span>
            </div>

            {/* Headline */}
            <h2
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-[1.1] mb-5 drop-shadow-[0_2px_15px_rgba(0,0,0,0.9)]"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              {t.gulpit.processTitle}
            </h2>

            {/* Subtext */}
            <p className="text-sm sm:text-base text-neutral-300 font-light leading-relaxed mb-8 drop-shadow-[0_1px_8px_rgba(0,0,0,0.9)]">
              {t.gulpit.processDesc}
            </p>

            {/* Process Checklist */}
            <div className="flex flex-col gap-4 text-sm sm:text-base text-neutral-200 font-light">
              {t.gulpit.processBullets.map((text, idx) => (
                <div key={idx} className="flex items-center gap-3.5 group">
                  <div className="w-6 h-6 rounded-full bg-[#00BFFF]/10 border border-[#00BFFF]/30 flex items-center justify-center text-[#00BFFF] shrink-0 group-hover:scale-110 transition-transform">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  </div>
                  <span className="group-hover:text-white transition-colors">{text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Video Showcase with Dedicated MP4 */}
          <div className="lg:col-span-7 relative">
            <div
              onClick={() => setIsVideoModalOpen(true)}
              className="relative w-full aspect-video sm:aspect-[16/10] rounded-3xl overflow-hidden border border-white/15 bg-black/60 shadow-[0_25px_60px_rgba(0,0,0,0.9)] group cursor-pointer"
            >
              {/* Dedicated Gulpit Background Video (Autoplay loop muted) */}
              <video
                src="/brands/gulpit/gulpit_video.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-80"
              />

              {/* Dark Overlay with Ambient Glow */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/30 group-hover:via-black/10 transition-colors" />

              {/* Central Play Icon Button */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
                <div className="relative w-16 sm:w-20 h-16 sm:h-20 rounded-full bg-black/60 border border-white/40 group-hover:border-[#00BFFF] backdrop-blur-md flex items-center justify-center text-white group-hover:text-[#00BFFF] group-hover:scale-110 transition-all duration-300 shadow-[0_0_30px_rgba(0,191,255,0.4)]">
                  <Play className="w-7 sm:w-8 h-7 sm:h-8 fill-current ml-1" />
                  {/* Subtle Pulse Ring */}
                  <span className="absolute inset-0 rounded-full border border-[#00BFFF]/50 animate-ping pointer-events-none" />
                </div>

                {/* Video Caption & Duration */}
                <div className="mt-4">
                  <span
                    className="text-base sm:text-lg font-medium text-white tracking-wide block drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]"
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                  >
                    {t.gulpit.watchProcess}
                  </span>
                  <span className="text-xs text-neutral-400 font-mono tracking-wider mt-1 block">
                    {t.gulpit.filmLabel}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* SECTION 3A: FORMAT 01 — 310 g FAMILY SQUEEZE BOTTLES                      */}
        {/* ========================================================================= */}
        <section id="flavours" className="mb-24 sm:mb-32 scroll-mt-24">
          {/* Format Distinction Banner & Quick Jump */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-white/10">
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-[#00BFFF]/50 bg-[#00BFFF]/10 shadow-[0_0_20px_rgba(0,191,255,0.2)]">
              <span className="w-2 h-2 rounded-full bg-[#00BFFF] shadow-[0_0_8px_#00BFFF]" />
              <span
                className="text-[11px] sm:text-xs font-mono tracking-[0.22em] text-[#00BFFF] uppercase font-semibold"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                {t.gulpit.pack310Badge}
              </span>
            </div>

            <a
              href="#pack-100ml"
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-amber-400/40 hover:border-amber-400 bg-amber-400/5 hover:bg-amber-400/15 text-[11px] sm:text-xs text-amber-300 font-mono tracking-wider uppercase transition-all"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              <span>{t.gulpit.pack100Badge}</span>
              <span>↓</span>
            </a>
          </div>

          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
            <div>
              {/* Eyebrow */}
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2 h-2 rounded-full bg-[#00BFFF] shadow-[0_0_8px_#00BFFF]" />
                <span
                  className="text-xs font-semibold tracking-[0.28em] text-neutral-300 uppercase"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  {t.gulpit.flavoursEyebrow}
                </span>
              </div>

              <h2
                className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                {t.gulpit.flavoursTitle}
              </h2>
            </div>

            <p className="text-sm sm:text-base text-neutral-300 font-light max-w-md leading-relaxed">
              {t.gulpit.flavoursSubtitle}
            </p>
          </div>

          {/* 10 Flavours Grid: 2 Rows of 5 (310 g Bottles) */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 sm:gap-8 lg:gap-6 xl:gap-8">
            {flavours.map((item) => (
              <div
                key={item.id}
                className="flex flex-col items-center text-center group cursor-pointer"
                onClick={() => setSelectedFlavour(item)}
              >
                {/* Bottle Showcase with Glossy Surface Shadow */}
                <div className="relative w-full aspect-[9/16] max-h-[360px] flex items-center justify-center mb-4">
                  {/* Subtle Floor Glow */}
                  <div
                    className="absolute bottom-2 w-3/4 h-8 rounded-full blur-xl opacity-20 group-hover:opacity-40 transition-opacity"
                    style={{ backgroundColor: item.accent }}
                  />

                  {/* 310g Bottle Cutout PNG */}
                  <div className="relative w-full h-full">
                    <Image
                      src={item.image}
                      alt={`${item.name} — 310g`}
                      fill
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                      className="object-contain object-bottom drop-shadow-[0_15px_30px_rgba(0,0,0,0.95)] group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                </div>

                {/* Pack Weight Pill */}
                <span className="px-2.5 py-0.5 rounded-full border border-[#00BFFF]/35 bg-[#00BFFF]/10 text-[10px] font-mono tracking-widest text-[#00BFFF] uppercase mb-2">
                  {item.packSize}
                </span>

                {/* Title */}
                <h3
                  className="text-sm sm:text-base font-semibold text-white tracking-tight mb-1.5 group-hover:text-[#00BFFF] transition-colors"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  {item.name}
                </h3>

                {/* Short Description */}
                <p className="text-xs text-neutral-400 font-light leading-relaxed mb-4 line-clamp-2 px-1">
                  {item.desc}
                </p>

                {/* View Details Pill Button */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedFlavour(item);
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-white/20 hover:border-[#00BFFF] bg-black/40 hover:bg-[#00BFFF]/10 text-[11px] sm:text-xs text-neutral-300 hover:text-white font-light tracking-wide transition-all duration-300 mt-auto"
                >
                  <span>{t.gulpit.viewDetails}</span>
                  <ArrowRight className="w-3 h-3 text-[#00BFFF]" />
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* ========================================================================= */}
        {/* SECTION 3B: FORMAT 02 — 100 ml (3.4 FL OZ) COMPACT SQUEEZE TUBES          */}
        {/* ========================================================================= */}
        <section
          id="pack-100ml"
          className="pt-20 sm:pt-28 mb-28 sm:mb-36 border-t border-white/15 scroll-mt-24"
        >
          {/* Distinct Format 02 Badge Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-amber-400/50 bg-amber-400/10 shadow-[0_0_20px_rgba(251,191,36,0.18)]">
              <span className="w-2 h-2 rounded-full bg-amber-400 shadow-[0_0_8px_#fbbf24]" />
              <span
                className="text-[11px] sm:text-xs font-mono tracking-[0.22em] text-amber-300 uppercase font-semibold"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                {t.gulpit.pack100Badge}
              </span>
            </div>

            <a
              href="#flavours"
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/15 hover:border-[#00BFFF]/60 bg-white/5 text-[11px] sm:text-xs text-neutral-300 hover:text-white font-mono tracking-wider uppercase transition-all"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              <span>↑</span>
              <span>{t.gulpit.pack310Badge}</span>
            </a>
          </div>

          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2 h-2 rounded-full bg-amber-400 shadow-[0_0_8px_#fbbf24]" />
                <span
                  className="text-xs font-semibold tracking-[0.28em] text-amber-300/90 uppercase"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  {t.gulpit.pack100Eyebrow}
                </span>
              </div>

              <h2
                className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                {t.gulpit.pack100Title}
              </h2>
            </div>

            <p className="text-sm sm:text-base text-neutral-300 font-light max-w-md leading-relaxed">
              {t.gulpit.pack100Subtitle}
            </p>
          </div>

          {/* 10 Compact 100ml Squeeze Tubes Grid: 2 Rows of 5 Cutouts (Scaled Compactly) */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 sm:gap-8 lg:gap-6 xl:gap-8">
            {tubes100ml.map((item) => (
              <div
                key={item.id}
                className="flex flex-col items-center text-center group cursor-pointer"
                onClick={() => setSelectedFlavour(item)}
              >
                {/* Compact Tube Cutout Showcase (Proportionally smaller than 310g bottles) */}
                <div className="relative w-full aspect-[9/16] max-h-[285px] flex items-center justify-center mb-4">
                  {/* Subtle Floor Glow */}
                  <div
                    className="absolute bottom-2 w-2/3 h-7 rounded-full blur-xl opacity-20 group-hover:opacity-45 transition-opacity"
                    style={{ backgroundColor: item.accent }}
                  />

                  {/* 100ml Squeeze Tube Cutout PNG */}
                  <div className="relative w-full h-full">
                    <Image
                      src={item.image}
                      alt={`${item.name} — 100ml Squeeze Tube`}
                      fill
                      sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 18vw"
                      className="object-contain object-bottom drop-shadow-[0_14px_28px_rgba(0,0,0,0.95)] group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                </div>

                {/* Distinct 100ml Volume Badge */}
                <span className="px-2.5 py-0.5 rounded-full border border-amber-400/40 bg-amber-400/10 text-[10px] font-mono tracking-wider text-amber-300 uppercase mb-2">
                  {item.packSize}
                </span>

                {/* Title */}
                <h3
                  className="text-sm sm:text-base font-semibold text-white tracking-tight mb-1.5 group-hover:text-amber-300 transition-colors"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  {item.name}
                </h3>

                {/* Short Description */}
                <p className="text-xs text-neutral-400 font-light leading-relaxed mb-4 line-clamp-2 px-1">
                  {item.desc}
                </p>

                {/* View Details Pill Button */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedFlavour(item);
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-white/20 hover:border-amber-400 bg-black/40 hover:bg-amber-400/10 text-[11px] sm:text-xs text-neutral-300 hover:text-white font-light tracking-wide transition-all duration-300 mt-auto"
                >
                  <span>{t.gulpit.viewDetails}</span>
                  <ArrowRight className="w-3 h-3 text-amber-400" />
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* ========================================================================= */}
        {/* SECTION 3C: FORMAT 03 — ECONOMY PACK (15 g SPOUT POUCH • ₹10)            */}
        {/* ========================================================================= */}
        <section
          id="economy-pack"
          className="pt-20 sm:pt-28 mb-28 sm:mb-36 border-t border-white/15 scroll-mt-24"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-emerald-400/50 bg-emerald-400/10 shadow-[0_0_20px_rgba(52,211,153,0.18)]">
              <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
              <span
                className="text-[11px] sm:text-xs font-mono tracking-[0.22em] text-emerald-300 uppercase font-semibold"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                FORMAT 03 • ECONOMY PACK (15 g • ₹10)
              </span>
            </div>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
                <span
                  className="text-xs font-semibold tracking-[0.28em] text-emerald-300/90 uppercase"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  EVERYDAY VALUE SPOUT POUCH
                </span>
              </div>

              <h2
                className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                15 g Economy Pack.
              </h2>
            </div>

            <p className="text-sm sm:text-base text-neutral-300 font-light max-w-md leading-relaxed">
              Resealable 15 g spout pouches at ₹10 — zero added sugar, zero preservatives, crafted for everyday snacking and retail convenience.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 sm:gap-8 lg:gap-6 xl:gap-8">
            {economy15g.map((item) => (
              <div
                key={item.id}
                className="flex flex-col items-center text-center group cursor-pointer"
                onClick={() => setSelectedFlavour(item)}
              >
                <div className="relative w-full aspect-[9/16] max-h-[260px] flex items-center justify-center mb-4">
                  <div
                    className="absolute bottom-2 w-2/3 h-7 rounded-full blur-xl opacity-20 group-hover:opacity-45 transition-opacity"
                    style={{ backgroundColor: item.accent }}
                  />
                  <div className="relative w-full h-full">
                    <Image
                      src={item.image}
                      alt={`${item.name} — 15g Economy Pack`}
                      fill
                      sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 18vw"
                      className="object-contain object-bottom drop-shadow-[0_14px_28px_rgba(0,0,0,0.95)] group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                </div>

                <span className="px-2.5 py-0.5 rounded-full border border-emerald-400/40 bg-emerald-400/10 text-[10px] font-mono tracking-wider text-emerald-300 uppercase mb-2">
                  {item.packSize}
                </span>

                <h3
                  className="text-sm sm:text-base font-semibold text-white tracking-tight mb-1.5 group-hover:text-emerald-300 transition-colors"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  {item.name}
                </h3>

                <p className="text-xs text-neutral-400 font-light leading-relaxed mb-4 line-clamp-2 px-1">
                  {item.desc}
                </p>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedFlavour(item);
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-white/20 hover:border-emerald-400 bg-black/40 hover:bg-emerald-400/10 text-[11px] sm:text-xs text-neutral-300 hover:text-white font-light tracking-wide transition-all duration-300 mt-auto"
                >
                  <span>{t.gulpit.viewDetails}</span>
                  <ArrowRight className="w-3 h-3 text-emerald-400" />
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* ========================================================================= */}
        {/* SECTION 3D: FORMAT 04 — HORECA PACK (9 g SINGLE-SERVE SACHET)             */}
        {/* ========================================================================= */}
        <section
          id="horeca-pack"
          className="pt-20 sm:pt-28 mb-28 sm:mb-36 border-t border-white/15 scroll-mt-24"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-purple-400/50 bg-purple-400/10 shadow-[0_0_20px_rgba(192,132,252,0.18)]">
              <span className="w-2 h-2 rounded-full bg-purple-400 shadow-[0_0_8px_#c084fc]" />
              <span
                className="text-[11px] sm:text-xs font-mono tracking-[0.22em] text-purple-300 uppercase font-semibold"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                FORMAT 04 • HORECA PACK (9 g SACHET)
              </span>
            </div>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2 h-2 rounded-full bg-purple-400 shadow-[0_0_8px_#c084fc]" />
                <span
                  className="text-xs font-semibold tracking-[0.28em] text-purple-300/90 uppercase"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  HOTELS • RESTAURANTS • CATERING
                </span>
              </div>

              <h2
                className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                9 g HORECA Sachets.
              </h2>
            </div>

            <p className="text-sm sm:text-base text-neutral-300 font-light max-w-md leading-relaxed">
              Hygienic 9 g single-serve sachets engineered for hotels, restaurants, cloud kitchens, airlines, and catering service.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 sm:gap-8 lg:gap-6 xl:gap-8">
            {horeca9g.map((item) => (
              <div
                key={item.id}
                className="flex flex-col items-center text-center group cursor-pointer"
                onClick={() => setSelectedFlavour(item)}
              >
                <div className="relative w-full aspect-[9/16] max-h-[240px] flex items-center justify-center mb-4">
                  <div
                    className="absolute bottom-2 w-2/3 h-7 rounded-full blur-xl opacity-20 group-hover:opacity-45 transition-opacity"
                    style={{ backgroundColor: item.accent }}
                  />
                  <div className="relative w-full h-full">
                    <Image
                      src={item.image}
                      alt={`${item.name} — 9g HORECA Sachet`}
                      fill
                      sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 18vw"
                      className="object-contain object-bottom drop-shadow-[0_14px_28px_rgba(0,0,0,0.95)] group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                </div>

                <span className="px-2.5 py-0.5 rounded-full border border-purple-400/40 bg-purple-400/10 text-[10px] font-mono tracking-wider text-purple-300 uppercase mb-2">
                  {item.packSize}
                </span>

                <h3
                  className="text-sm sm:text-base font-semibold text-white tracking-tight mb-1.5 group-hover:text-purple-300 transition-colors"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  {item.name}
                </h3>

                <p className="text-xs text-neutral-400 font-light leading-relaxed mb-4 line-clamp-2 px-1">
                  {item.desc}
                </p>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedFlavour(item);
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-white/20 hover:border-purple-400 bg-black/40 hover:bg-purple-400/10 text-[11px] sm:text-xs text-neutral-300 hover:text-white font-light tracking-wide transition-all duration-300 mt-auto"
                >
                  <span>{t.gulpit.viewDetails}</span>
                  <ArrowRight className="w-3 h-3 text-purple-400" />
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* ========================================================================= */}
        {/* SECTION 4: REAL INGREDIENTS (Goodness You Can See.) */}
        {/* ========================================================================= */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center mb-24 sm:mb-32">
          {/* Left Column: Text & CTA */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            {/* Eyebrow */}
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2 h-2 rounded-full bg-[#00BFFF] shadow-[0_0_8px_#00BFFF]" />
              <span
                className="text-xs font-semibold tracking-[0.28em] text-neutral-300 uppercase"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                {t.gulpit.realIngredientsEyebrow}
              </span>
            </div>

            {/* Headline */}
            <h2
              className="text-4xl sm:text-5xl lg:text-[54px] font-bold text-white tracking-tight leading-[1.08] mb-6 drop-shadow-[0_2px_15px_rgba(0,0,0,0.9)]"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              {t.gulpit.realTitle1}<br />
              {t.gulpit.realTitle2} <span className="text-[#00BFFF]">{t.gulpit.realTitleHighlight}</span>
            </h2>

            {/* Subtitle */}
            <p className="text-sm sm:text-base text-neutral-300 font-light leading-relaxed mb-8 drop-shadow-[0_1px_8px_rgba(0,0,0,0.9)]">
              {t.gulpit.realDesc}
            </p>

            {/* CTA Button */}
            <div>
              <button
                onClick={() => setSelectedFlavour(flavours[0])}
                className="inline-flex items-center gap-3 px-8 py-3.5 rounded-full border border-[#00BFFF]/70 hover:border-[#00BFFF] bg-black/40 hover:bg-[#00BFFF]/10 text-xs sm:text-sm text-white font-medium tracking-wide transition-all duration-300 group shadow-xl shadow-black/80 cursor-pointer"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                <span>{t.gulpit.ourIngredientsBtn}</span>
                <ArrowRight className="w-4 h-4 text-[#00BFFF] transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </div>
          </div>

          {/* Right Column: High-Res Ingredients Splash Visual */}
          <div className="lg:col-span-7 relative flex items-center justify-center">
            <div className="relative w-full aspect-[16/10] sm:aspect-[16/9.5] max-w-[720px] rounded-3xl overflow-hidden">
              <Image
                src="/brands/gulpit/ingredients_splash.png"
                alt="Goodness You Can See - Fresh Ingredients Splash"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-contain object-center drop-shadow-[0_20px_45px_rgba(0,0,0,0.95)] hover:scale-[1.02] transition-transform duration-700"
              />
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER: Matching Exact Design in Template */}
      <footer className="relative z-10 w-full py-10 px-6 sm:px-10 md:px-12 lg:px-16 xl:px-20 border-t border-white/10 max-w-[1580px] mx-auto flex flex-col md:flex-row items-center justify-between text-xs text-neutral-400 gap-6">
        {/* Brand Emblem + Typography Lockup */}
        <Link href="/" className="flex items-center select-none group">
          <div className="relative w-40 sm:w-48 aspect-[1789/367] shrink-0">
            <Image
              src="/avinyates_logo_new.png"
              alt="AVINYATES® INDIA — Inspiring Innovation"
              fill
              sizes="192px"
              className="object-contain object-left"
            />
          </div>
        </Link>

        {/* Center Nav Links */}
        <div
          className="flex items-center flex-wrap justify-center gap-6 sm:gap-8 text-xs font-normal"
          style={{ fontFamily: "'Montserrat', sans-serif" }}
        >
          <Link href="/team" className="text-neutral-300 hover:text-white transition-colors">
            {t.nav.ourTeam}
          </Link>
          <span className="text-[#00BFFF] relative font-medium">
            Gulpit
            <span className="absolute left-0 right-0 -bottom-1 h-[2px] bg-[#00BFFF] rounded-full" />
          </span>
          <Link href="/snackys" className="text-neutral-300 hover:text-white transition-colors">
            SNACKYS
          </Link>
          <Link href="/businesses/brahm" className="text-neutral-300 hover:text-white transition-colors">
            {t.nav.brahm}
          </Link>
          <Link href="/contact" className="text-neutral-300 hover:text-white transition-colors">
            {t.common.getInTouch}
          </Link>
        </div>

        {/* Right Socials & Copyright */}
        <div className="flex items-center gap-5 text-xs text-neutral-400">
          <div className="flex items-center gap-3.5 text-neutral-300">
            <a href="#" aria-label="LinkedIn" className="hover:text-[#00BFFF] transition-colors">
              <svg className="w-4 h-4 fill-currentColor" viewBox="0 0 24 24">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
              </svg>
            </a>
            <a href="#" aria-label="Instagram" className="hover:text-[#00BFFF] transition-colors">
              <svg className="w-4 h-4 fill-currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </a>
            <a href="#" aria-label="YouTube" className="hover:text-[#00BFFF] transition-colors">
              <svg className="w-4 h-4 fill-currentColor" viewBox="0 0 24 24">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
              </svg>
            </a>
          </div>

          <span className="text-neutral-600">|</span>
          <span className="text-[11px] text-neutral-400 whitespace-nowrap">
            © 2026 AVINYATES INDIA. FMCG Division.
          </span>
        </div>
      </footer>

      {/* ========================================================================= */}
      {/* FLAVOUR DETAILS MODAL */}
      {/* ========================================================================= */}
      {selectedFlavour && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-2xl animate-in fade-in duration-200"
          onClick={() => setSelectedFlavour(null)}
        >
          <div
            className="relative w-full max-w-xl bg-neutral-950/95 border border-white/20 rounded-3xl p-6 sm:p-8 text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            <button
              onClick={() => setSelectedFlavour(null)}
              className="absolute top-5 right-5 p-2 rounded-full bg-white/10 hover:bg-white/20 text-neutral-300 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex flex-col sm:flex-row items-center gap-6 mb-6">
              <div className="relative w-32 h-52 shrink-0">
                <Image
                  src={selectedFlavour.image}
                  alt={selectedFlavour.name}
                  fill
                  sizes="128px"
                  className="object-contain object-bottom drop-shadow-xl"
                />
              </div>

              <div>
                <span
                  className="text-xs font-mono tracking-widest uppercase font-semibold block mb-1"
                  style={{ color: selectedFlavour.accent }}
                >
                  {selectedFlavour.tag} &bull; {selectedFlavour.packSize}
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2">
                  {selectedFlavour.name}
                </h3>
                <p className="text-xs sm:text-sm text-neutral-300 font-light leading-relaxed">
                  {selectedFlavour.desc}
                </p>
              </div>
            </div>

            <div className="space-y-3 pt-4 border-t border-white/10 text-xs sm:text-sm">
              <div>
                <span className="text-neutral-400 font-normal">Ingredients: </span>
                <span className="text-white font-light">{selectedFlavour.ingredients}</span>
              </div>
              <div>
                <span className="text-neutral-400 font-normal">Suggested Pairings: </span>
                <span className="text-[#00BFFF] font-light">{selectedFlavour.pairings}</span>
              </div>
              <div>
                <span className="text-neutral-400 font-normal">Technology: </span>
                <span className="text-white font-light">Vacuum concentration &bull; Zero added preservatives &bull; Zero added sugar</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* FULLSCREEN VIDEO MODAL (Plays the dedicated Gulpit video with audio & controls) */}
      {/* ========================================================================= */}
      {isVideoModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 bg-black/95 backdrop-blur-2xl animate-in fade-in duration-200"
          onClick={() => setIsVideoModalOpen(false)}
        >
          <div
            className="relative w-full max-w-5xl aspect-video rounded-3xl overflow-hidden border border-white/20 bg-black shadow-[0_30px_90px_rgba(0,0,0,0.95)] flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setIsVideoModalOpen(false)}
              className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-black/70 hover:bg-white/20 text-white/80 hover:text-white transition-colors border border-white/20 backdrop-blur-md"
              aria-label="Close video"
            >
              <X className="w-5 h-5" />
            </button>

            <video
              src="/brands/gulpit/gulpit_video.mp4"
              controls
              autoPlay
              playsInline
              className="w-full h-full object-contain bg-black"
            />
          </div>
        </div>
      )}
    </div>
  );
}
