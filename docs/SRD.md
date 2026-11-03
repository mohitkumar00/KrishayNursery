# System Requirements Document (SRD)
## Krishay Nursery — Botanical Showcase & Inquiry Platform

**Document Version:** 1.1.0 (Post-Competitor & Market Research Update)  
**Status:** Approved for Implementation  
**Date:** March 2026  
**Target Domain / Project:** Krishay Nursery (`c:\Personal\KrishayNursery`)

---

## 1. Executive Summary & Market Context

### 1.1 Project Objective
**Krishay Nursery** is envisioned as a premier digital storefront and visual botanical catalog designed to showcase flowering plants, indoor foliage, exotic succulents, handcrafted pots/planters, and curated gardening supplies.

Following market research into leading digital plant brands (*Ugaoo, myBageecha, Kyari, Patch Plants, and The Sill*), the platform incorporates high-conversion discovery patterns:
1. **Taxonomy by Botany & by Lifestyle:** Browse by biological plant type, or by lifestyle intent (*Vastu & Good Luck, Pet-Friendly, Low-Light/Unkillable, Space Placement*).
2. **Integrated Planter Pairing & Stands:** Merchandising plants alongside self-watering planters, terracotta pots, and elevated metal/wooden stands.
3. **Curated Garden Kits & Green Gifting:** Pre-bundled starter packs and corporate/wedding bulk gifting inquiries.
4. **Frictionless Lead Capture:** Pre-populated WhatsApp inquiry links and a multi-item **"Inquiry Basket"** that lets customers inquire about multiple items in one message.
5. **Strict Local Asset Architecture:** 100% self-hosted, royalty-free local assets (no external hotlinks).

---

## 2. Competitive Benchmarking & Added Innovations

Based on industry research of category leaders, the following high-value enhancements are integrated into Krishay Nursery:

| Benchmark Feature | Industry Precedent | Krishay Nursery Implementation |
| :--- | :--- | :--- |
| **Space / Room Curation** | Kyari, Patch Plants | "Shop by Space" quick filters: Living Room Statement, Balcony Bloom, Bedroom Air-Purifier, Desk Companion. |
| **Vastu & Feng Shui** | Ugaoo, Kyari, Nurserylive | Dedicated Vastu collection (Money Plant, Lucky Bamboo, Jade, Holy Basil, Peace Lily). |
| **Pet-Safe Non-Toxic** | The Sill, Patch Plants | Non-toxic verification badge and filter for households with cats and dogs. |
| **Self-Watering Pots** | Kyari, Ugaoo | Sub-irrigation reservoir planters with water level indicators for busy homeowners. |
| **Multi-Item Inquiry** | *Unique Krishay Advantage* | "Inquiry Basket" allows shortlisting 3–10 items and generating a single clean WhatsApp or Email quotation request. |
| **Zero-Hotlink Media** | *Privacy & Stability Mandate* | All imagery is downloaded and bundled locally into `/public/assets/images/` for offline reliability and speed. |

---

## 3. Product Catalog Taxonomy & Data Model

The catalog is structured into four main pillars plus lifestyle/intent facets:

```
Krishay Nursery Catalog
├── 🌸 1. Flowers & Live Plants
│   ├── Flowering Beauties (Bougainvillea, Hibiscus, Roses, Arabian Jasmine/Mogra, Orchids)
│   ├── Statement Indoor Foliage & Air Purifiers (Monstera Deliciosa, Snake Plant, Areca Palm, ZZ Plant, Fiddle Leaf)
│   ├── Succulents & Cacti (Jade Plant, Haworthia, Echeveria, Golden Barrel Cactus)
│   ├── Bonsai & Specimen Plants (Ficus Microcarpa, Adenium Desert Rose, Pachira Money Tree)
│   └── Fragrant & Culinary Herbs (Sweet Basil, Spearmint, Lemongrass, Curry Leaf)
│
├── 🏺 2. Pots, Planters & Elevation
│   ├── Handcrafted Ceramic & Glazed Planters
│   ├── Natural Terracotta & Clay Pots (Breathable, artisanal)
│   ├── Modern Self-Watering Pots (Reservoir & wick system)
│   ├── Balcony Railing & Hanging Baskets (Saddle pots, macramé hangers)
│   ├── Lightweight Fiberstone & Architectural Pots
│   └── Elevated Stands & Racks (Mid-century wooden stands, powder-coated iron risers)
│
├── 🌿 3. Soil, Nutrition & Plant Health
│   ├── Specialized Potting Mixes (Ready-to-use Aroid Mix, Gritty Succulent Mix, Enriched Pot-O-Mix)
│   ├── Soil Conditioners (Compressed Coco Peat blocks, Horticultural Perlite, Vermiculite)
│   ├── Organic Nutrition (Pure Vermicompost, Seaweed Extract liquid tonic, Steamed Bone Meal, Neem Cake)
│   ├── Eco Pest Control & Care (Cold-pressed organic Neem Oil spray, Sticky pest traps, Leaf shine)
│   └── Landscaping Accents (Polished White Marble Chips, Natural River Pebbles, Coco Coir Poles)
│
└── 🎁 4. Curated Kits & Green Gifting
    ├── Balcony Garden Starter Kit (3 flowering plants + 3 terracotta pots + 5kg enriched mix + trowel)
    ├── NASA Clean Air Trio (Snake Plant, Peace Lily, Spider Plant in matching ceramic pots)
    └── Bulk Corporate & Event Gifting (Desk plants in personalized custom-branded pots with care cards)
```

---

## 4. Local Asset Management Architecture

The project maintains a zero-remote-hotlink rule. All assets are downloaded and saved directly inside the project directory:

```text
public/assets/images/
├── hero/
│   └── nursery-hero.jpg
├── categories/
│   ├── cat-plants.jpg
│   ├── cat-pots.jpg
│   ├── cat-gardening.jpg
│   └── cat-starter-kits.jpg
├── plants/
│   ├── bougainvillea.jpg
│   ├── monstera.jpg
│   ├── peace-lily.jpg
│   ├── snake-plant.jpg
│   ├── jade-plant.jpg
│   ├── bonsai-ficus.jpg
│   └── areca-palm.jpg
├── pots/
│   ├── ceramic-planter.jpg
│   ├── terracotta-pot.jpg
│   ├── hanging-planter.jpg
│   └── modern-pot-stand.jpg
└── materials/
    ├── gardening-tools.jpg
    ├── organic-potting-mix.jpg
    ├── watering-can.jpg
    └── garden-pebbles.jpg
```

---

## 5. Functional Architecture & Inquiry Flows

### 5.1 Single Item Instant WhatsApp Inquiry
Every product card and PDP includes a direct **"Inquire on WhatsApp"** button. Clicking this triggers:
```text
https://wa.me/<NURSERY_PHONE>?text=Hi%20Krishay%20Nursery!%20I%20am%20interested%20in%20learning%20more%20about%20the%20*Monstera%20Deliciosa*%20(SKU:%20KN-PLN-002).%20Is%20it%20currently%20available?
```

### 5.2 Consolidated "Inquiry Basket" Flow
For customers planning a balcony renovation or garden setup:
1. Customer clicks **"Add to Inquiry"** on desired plants, pots, and soil mixes.
2. Floating badge updates count with a subtle spring bounce.
3. Opening the Inquiry Drawer allows setting approximate quantities or special notes.
4. Clicking **"Send WhatsApp Inquiry"** opens WhatsApp with a neatly structured multi-item manifest.
5. Alternative **"Send Email Quotation Request"** modal for bulk or corporate buyers.
