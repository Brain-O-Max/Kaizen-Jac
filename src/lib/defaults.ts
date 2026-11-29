import { SITES, type SiteId } from './site';
import type { SiteContent } from './types';

// Default content used until an admin saves changes (storage/content.json).
export const defaultContent: SiteContent = {
  meta: {
    title: "Kaizen JAC — Minimal Corporate Ecosystem | Design, Enterprise & Training",
    description: "Kaizen JAC is a modern corporate umbrella group in Bangladesh combining luxury real estate development, multi-commodity import-export, and high-impact vocational technical training.",
    keywords: "Kaizen JAC, Kaizen Design and Development, Kaizen Enterprise, Kaizen Training Center, Real Estate Dhaka, Import Export Bangladesh, TVET Training Dhaka",
    contactEmail: "Kaizen.jac@gmail.com",
    contactPhone: "01755520178"
  },
  umbrella: {
    name: "Kaizen JAC",
    tagline: "Continuous Improvement. Unified Excellence.",
    philosophy: "Grounded in Kaizen (改善)—the Japanese philosophy of continuous, relentless, and incremental improvement.",
    intro: "Kaizen JAC bridges urban infrastructure development, international multi-commodity commerce, and vocational human capital empowerment under one modern, trustworthy identity.",
    stats: [
      { label: "Core Divisions", value: "03" },
      { label: "Practical Training", value: "80%" },
      { label: "Safety & QC", value: "100%" },
      { label: "BNBC Standards", value: "Compliant" }
    ],
    offices: [
      {
        title: "Kaizen Design & Development (HQ)",
        address: "House #101, Road 04, Block #D, Mohanogor Project, Rampura, Dhaka",
        business: "design-dev"
      },
      {
        title: "Kaizen Design & Development (Branch)",
        address: "House #121, Road #1, Block #F, Banani, Dhaka 1219, Bangladesh",
        business: "design-dev"
      },
      {
        title: "Kaizen Enterprise (Corporate Office)",
        address: "Falguni Apartment, House #326/347, Road 14, Block #A, Bashundhara R/A, Dhaka",
        business: "enterprise"
      },
      {
        title: "Kaizen Training Center",
        address: "Dhaka, Bangladesh",
        business: "training-center"
      }
    ]
  },
  contacts: {
    primaryEmail: "Kaizen.jac@gmail.com",
    phones: ["01755520178", "+880 1538-191790"],
    workingHours: "Sunday - Thursday: 9:00 AM - 6:00 PM"
  },
  businesses: [
    {
      id: "design-dev",
      name: "Kaizen Design & Development",
      shortTitle: "Real Estate & Construction",
      tagline: "Evolving Lifestyles Through Engineering Precision & Refined Architecture",
      image: "/uploads/kaizen_building_design.jpg",
      images: ["/uploads/kaizen_building_design.jpg", "/uploads/hero-design-1.jpg", "/uploads/hero-design-2.jpg", "/uploads/hero-design-3.jpg"],
      accentColor: "#2563EB",
      badge: "Architecture & Real Estate",
      summary: "Prioritizing architectural refinement, BNBC structural safety compliance, and joint-venture asset management for Dhaka landowners.",
      overview: "At Kaizen Design & Development, every square foot we craft reflects our commitment to superior engineering and refined spatial utility. We seamlessly integrate functional, contemporary design with sustainable engineering to deliver premium residential and commercial landmarks across Dhaka's premier neighborhoods.",
      keyCapabilities: [
        "Architectural & Interior Design (Climate-resilient, cross-ventilated spaces)",
        "Structural Engineering & Safety (Full BNBC compliance, BUET tested steel)",
        "Joint-Venture Asset Management (Fair, transparent partnerships for Dhaka landowners)",
        "Turnkey Construction & RAJUK Approvals (End-to-end residential & commercial management)"
      ],
      targetAudience: "Landowners in Greater Dhaka, Luxury Homebuyers, Commercial Real Estate Investors",
      whyUs: [
        "The Kaizen Workflow Audit: Eliminates delays & material waste to maximize client value.",
        "Strict Multi-Tier QC: BUET-tested steel and high-grade ready-mix concrete guarantee longevity.",
        "On-Time Delivery Guarantee: Punctual property handovers powered by automated project tracking."
      ],
      services: [
        { name: "Architectural Planning & 3D Visualization", desc: "Climate-adapted modern layouts maximizing natural light and ventilation." },
        { name: "Structural Design & Safety Engineering", desc: "Earthquake & wind-load resistance built strictly to BNBC codes." },
        { name: "Joint-Venture Development", desc: "Transparent, legal land-sharing models maximizing returns for Dhaka landowners." },
        { name: "Turnkey Building Construction", desc: "Complete luxury apartment and corporate tower construction from site prep to handover." },
        { name: "RAJUK Plan & Approval Support", desc: "Complete legal, urban planning, and municipal compliance support." },
        { name: "Soil Test & Engineering Consultancy", desc: "Rigorous geological testing and site stability analysis." }
      ],
      // Extended Detailed Project Portfolio
      projects: [
        {
          id: "proj-1",
          name: "The Infinity Tower",
          images: ["/uploads/project-infinity-tower-1.jpg", "/uploads/project-infinity-tower-2.jpg"],
          category: "Commercial & Luxury Residential",
          status: "Ongoing Flagship Venture",
          location: "Block F, Banani, Dhaka",
          area: "48,000 Sq. Ft. Total Built Area",
          floors: "18 Storeys + 3 Sub-Basement Basements",
          completion: "Q4 2027",
          highlights: "Rooftop green oasis, BNBC Zone-3 earthquake resistance, BUET certified 72.5 grade structural steel, double-glazed curtain wall facade.",
          description: "A state-of-the-art corporate & residential landmark featuring cross-ventilated floor layouts, smart home automation infrastructure, and 100% emergency power backup."
        },
        {
          id: "proj-2",
          name: "Mohanogor Eco-Residences",
          images: ["/uploads/project-eco-residences-1.jpg", "/uploads/project-eco-residences-2.jpg"],
          category: "Luxury Residential Apartments",
          status: "Under Construction",
          location: "Block D, Mohanogor Project, Rampura, Dhaka",
          area: "26,500 Sq. Ft.",
          floors: "10 Storeys",
          completion: "Q2 2027",
          highlights: "Cross-ventilated architecture, climate-adapted shading, rain-water harvesting system, RAJUK approved site plan.",
          description: "Designed specifically for modern urban families, offering 3-bedroom luxury layouts with maximum natural lighting, high-grade ready-mix concrete, and green balcony gardens."
        },
        {
          id: "proj-3",
          name: "Banani Executive Enclave",
          images: ["/uploads/project-banani-enclave-1.jpg", "/uploads/project-banani-enclave-2.jpg"],
          category: "Corporate Office Hub",
          status: "Planning & Land Joint-Venture",
          location: "Road 1, Block F, Banani, Dhaka",
          area: "35,000 Sq. Ft.",
          floors: "14 Storeys",
          completion: "Q1 2028",
          highlights: "Open-plan corporate suites, multi-tier automated fire safety systems, high-speed gearless elevators.",
          description: "A prestigious corporate address built for international trade firms, financial institutions, and tech enterprises seeking BNBC-compliant office infrastructure."
        },
        {
          id: "proj-4",
          name: "Greater Dhaka Residential Enclave",
          images: ["/uploads/project-dhaka-residential-1.jpg", "/uploads/project-dhaka-residential-2.jpg"],
          category: "Joint-Venture Landowner Venture",
          status: "Landowner Applications Open",
          location: "Emerging Micro-Markets, Greater Dhaka",
          area: "Flexible Parcel Sizes",
          floors: "8 to 12 Storeys",
          highlights: "Fair 50/50 asset sharing ratio, legally secure deed transfer, bank financing assistance for landowners.",
          description: "Custom joint-venture development solutions empowering Dhaka property owners to transform their raw land into high-value luxury apartment complexes without capital risk."
        }
      ]
    },
    {
      id: "enterprise",
      name: "Kaizen Enterprise",
      shortTitle: "International Multi-Commodity Trade",
      tagline: "Connecting Global Supply Chains with Quality Food & Non-Food Goods",
      image: "/uploads/kaizen_enterprise_trade.jpg",
      images: ["/uploads/kaizen_enterprise_trade.jpg", "/uploads/hero-enterprise-1.jpg", "/uploads/hero-enterprise-2.jpg", "/uploads/hero-enterprise-3.jpg"],
      accentColor: "#0D9488",
      badge: "Import, Export & Distribution",
      summary: "A premier multi-commodity international trading house headquartered in Dhaka, specializing in high-demand Food and Non-Food trade.",
      overview: "Kaizen Enterprise bridges global manufacturers with Bangladesh's rapidly growing consumer and industrial sectors, while simultaneously bringing premium Bangladeshi products to the international market through tech-driven supply chains.",
      keyCapabilities: [
        "Cold Chain & Warehousing (Temperature-controlled facilities in Dhaka & Chattogram)",
        "Multi-Tier Quality Compliance (BSTI, FDA, ISO, HACCP, SGS verification)",
        "Expert Trade Finance & Logistics (L/C execution, zero-demurrage customs clearance)",
        "Global Sourcing & Export Distribution (Connecting South Asia, Europe, Middle East, USA)"
      ],
      targetAudience: "Global Food Importers, Local Industrial Manufacturers, Retail Distributors, RMG Exporters",
      whyUs: [
        "Continuous Supply Optimization: Tech-driven logistics ensuring fresh inventory & fast turnaround.",
        "Uncompromising Halal & Hygiene Standards: Global product specification compliance.",
        "Zero Unexpected Demurrage: Masterful bank documentation & L/C execution."
      ],
      services: [
        { name: "Food Imports (Feeding the Nation)", desc: "Bulk edible oils, pulses, dairy powder (Aus/NZ), FMCG snacks, fresh/dried fruits, and infant milk & baby food supplements." },
        { name: "Food Exports (Flavors of Bangladesh)", desc: "Premium Chinigura/Kalijira aromatic rice, HACCP frozen Black Tiger shrimp, and organic spices." },
        { name: "Non-Food Imports (Industrial & Retail)", desc: "Personal care, household plastic polymer granules, and RMG textile yarns/dyes." },
        { name: "Non-Food Exports (Global Manufacturing)", desc: "Ethically manufactured RMG knitwear/denim, eco-friendly jute products, and finished leather." }
      ],
      ports: ["Chattogram Seaport", "Mongla Seaport", "Benapole Land Port", "Hazrat Shahjalal Int'l Airport (Dhaka)"],
      // Product catalog shown on the /enterprise page; editable in the admin panel.
      productCategories: [
        {
          id: "infant-milk",
          title: "Infant Milk Supplements (Formula)",
          tag: "Food Imports · Infant Nutrition",
          summary: "Infant formula and milk supplements for newborns, infants and toddlers.",
          items: [
            {
              name: "First Infant Formula",
              images: ["/uploads/product-infant-formula-1.jpg", "/uploads/product-infant-formula-2.jpg"],
              description: "Based on whey protein, this is the primary choice for newborns and babies up to 12 months if breastfeeding is not used or needs supplementing."
            },
            {
              name: "Follow-On & Growing-Up Milk",
              images: ["/uploads/product-growing-up-milk-1.jpg", "/uploads/product-growing-up-milk-2.jpg"],
              description: "Designed for older infants and toddlers (from 6 months to 2+ years) to complement a broadening solid-food diet, such as Aptamil Stage 4 or Nido."
            },
            {
              name: "Vitamin D and Micronutrients",
              images: ["/uploads/product-micronutrients-1.jpg", "/uploads/product-micronutrients-2.jpg"],
              description: "Exclusively breastfed babies or those consuming less than 500ml of formula per day generally require a daily vitamin D supplement (8.5 to 10 µg) from birth."
            }
          ]
        },
        {
          id: "baby-food",
          title: "Baby Food Supplements",
          tag: "Food Imports · Infant Nutrition",
          summary: "Complementary foods and fortified cereals for babies from 6 months.",
          items: [
            {
              name: "Complementary Foods (6+ Months)",
              images: ["/uploads/product-complementary-food-1.jpg", "/uploads/product-complementary-food-2.jpg"],
              description: "Solid foods should start around 6 months while continuing breast milk or formula. Begin with iron-fortified baby cereals, pureed vegetables, fruits, and soft mashable foods."
            },
            {
              name: "Fortified Cereals",
              images: ["/uploads/product-fortified-cereal-1.jpg", "/uploads/product-fortified-cereal-2.jpg"],
              description: "Products like Nestlé Cerelac provide added iron, zinc, and energy to support rapid cognitive and physical development."
            },
            {
              name: "Calorie and Nutrient Boosting",
              images: ["/uploads/product-nutrient-boost-1.jpg", "/uploads/product-nutrient-boost-2.jpg"],
              description: "For slow-weight-gain scenarios under medical guidance, dry iron-fortified cereal or powdered baby formula can be mixed into pureed meats or vegetables."
            }
          ]
        }
      ],
      // Extended Detailed Trade Portfolio Items
      projects: [
        {
          id: "trade-1",
          name: "Global Agro & Food Commodities Division",
          images: ["/uploads/project-agro-food-1.jpg", "/uploads/project-agro-food-2.jpg"],
          category: "Food Imports & Bulk Sourcing",
          status: "Active Year-Round Supply",
          location: "Chattogram Port & Dhaka Cold Storage",
          volume: "Bulk Tonnage Supply",
          certifications: "BSTI, HACCP, FDA Halal Certified",
          highlights: "Refined soybean/sunflower oils, lentils, Australian whole milk powder, Middle Eastern dates and walnuts.",
          description: "Supplying high-demand food staples to domestic wholesale networks, modern retail supermarkets, and food processors across Bangladesh."
        },
        {
          id: "trade-2",
          name: "Flavors of Bangladesh Export Line",
          images: ["/uploads/project-bd-export-1.jpg", "/uploads/project-bd-export-2.jpg", "/uploads/project-bd-export-3.jpg"],
          category: "Premium Agro & Seafood Exports",
          status: "Exporting to Europe, Middle East & USA",
          location: "Mongla Port & Dhaka Airport Cargo",
          certifications: "ISO 22000, HACCP Grade A",
          highlights: "Aromatic Chinigura & Kalijira rice, organic spices, frozen Black Tiger shrimp, and authentic Bangladeshi processed snacks.",
          description: "Promoting authentic Bangladeshi agricultural produce and seafood in international markets under strict EU & US FDA import compliance."
        },
        {
          id: "trade-3",
          name: "RMG & Industrial Textile Raw Material Sourcing",
          images: ["/uploads/project-textile-1.jpg", "/uploads/project-textile-2.jpg"],
          category: "Non-Food Industrial Imports",
          status: "Partnered with 45+ RMG Factories",
          location: "Benapole Land Port & Dhaka EPZ",
          highlights: "Specialized combed yarns, eco-certified reactive dyes, high-tensile plastic polymer granules for packaging.",
          description: "Feeding Bangladesh's world-leading Ready-Made Garment (RMG) manufacturing sector with premium raw inputs at zero-demurrage customs efficiency."
        },
        {
          id: "trade-4",
          name: "Eco-Friendly Jute & Leather Export Portfolio",
          images: ["/uploads/project-jute-leather-1.jpg", "/uploads/project-jute-leather-2.jpg"],
          category: "Non-Food Green Exports",
          status: "Active Export Orders",
          location: "Chattogram Seaport to Global Ports",
          highlights: "Biodegradable jute hessian cloth, twine, eco-shopping bags, and finished crust leather goods.",
          description: "Meeting global demand for eco-friendly green alternatives by supplying European and Asian retailers with sustainable jute products and footwear."
        }
      ]
    },
    {
      id: "training-center",
      name: "Kaizen Training Center",
      shortTitle: "Technical & Vocational HR Development",
      tagline: "Transforming Raw Human Potential into Employment-Ready Technical Assets",
      image: "/uploads/kaizen_training_center.jpg",
      images: ["/uploads/kaizen_training_center.jpg", "/uploads/hero-training-1.jpg", "/uploads/hero-training-2.jpg", "/uploads/hero-training-3.jpg"],
      accentColor: "#D97706",
      badge: "TVET & Workforce Empowerment",
      summary: "A premier TVET institute bridging the skills gap with 80% practical, hands-on trade training and international career placement support.",
      overview: "Kaizen Training Center empowers youth, career-changers, and technical professionals with industry-aligned trade expertise. We prepare graduates to secure sustainable livelihoods domestically and in overseas migrant job markets.",
      keyCapabilities: [
        "Competency-Based Learning (80% Practical Shop-Floor Work, 20% Theory)",
        "Simulated Work Environments (Real electrical panels, plumbing rigs & healthcare props)",
        "Integrated Workplace Safety & Soft Skills (OHS standards, interview grooming, foreign languages)",
        "Active Employment Support Cell (Direct linkage with real estate, healthcare & overseas agencies)"
      ],
      targetAudience: "Youth, Career Changers, Overseas Job Seekers (Japan, Europe, Middle East), Corporate Technical Teams",
      whyUs: [
        "Day-One Employability: Hands-on shop floor practice ensures trainees perform immediately on hire.",
        "Global Career Pathways: Grooming for high-demand migration markets in Europe, Middle East & Japan.",
        "Ethical & Social Impact: Elevating living standards & boosting national remittance inflows."
      ],
      services: [
        { name: "IT & Digital Literacy", desc: "Workplace software, hardware troubleshooting, network basics, graphic design & freelancing." },
        { name: "Electronics Repair & Diagnostics", desc: "Smartphone, laptop, home appliance (AC, LED TV) diagnostics & circuit board soldering." },
        { name: "Caregiving & Healthcare Support", desc: "Geriatric care, nursing assistant skills, pediatric aid, First Aid/CPR & patient psychology." },
        { name: "Electrical Trades & Industrial Wiring", desc: "House wiring, distribution board architecture, motor controls & solar panel maintenance." },
        { name: "Plumbing & Pipefitting Technology", desc: "Commercial water/drainage piping, sanitary fixture installation & industrial blueprint reading." }
      ],
      trainingModel: "80% Practical / 20% Theory",
      // Extended Detailed Course & Vocational Program Portfolio
      projects: [
        {
          id: "course-1",
          name: "Caregiving & Healthcare Support (Global Migration Track)",
          images: ["/uploads/project-caregiving-1.jpg", "/uploads/project-caregiving-2.jpg"],
          category: "Healthcare & Overseas Employment",
          duration: "3 Months (300 Practical Lab Hours)",
          targetMarket: "Japan TITP, Middle East & European Care Sectors",
          highlights: "Geriatric nursing assistant simulation, patient psychology, First Aid/CPR certification, basic Japanese/German language grooming.",
          description: "A practice-intensive healthcare module designed for individuals aiming to secure high-demand caregiver roles abroad with full compliance to host country health standards."
        },
        {
          id: "course-2",
          name: "Industrial Electrical Trades & Renewable Solar Wiring",
          images: ["/uploads/project-electrical-solar-1.jpg", "/uploads/project-electrical-solar-2.jpg"],
          category: "Engineering & Technical Construction",
          duration: "3 Months (80% Shop-Floor Rigging)",
          targetMarket: "Domestic Real Estate & Industrial Plants",
          highlights: "Distribution board assembly, 3-phase motor controls, solar photovoltaic panel installation, workplace safety (OHS).",
          description: "Trains certified electricians ready for commercial building installations, industrial factory maintenance, and green solar energy deployments."
        },
        {
          id: "course-3",
          name: "Consumer Electronics & Hardware Repair Diagnostics",
          images: ["/uploads/project-electronics-repair-1.jpg", "/uploads/project-electronics-repair-2.jpg"],
          category: "Hardware Engineering & Micro-Soldering",
          duration: "2 Months (Hands-on Bench Repair)",
          targetMarket: "Telecom Repair Shops & Electronics Manufacturers",
          highlights: "Smartphone circuit diagnostics, laptop motherboard micro-soldering, inverter AC & LED TV troubleshooting.",
          description: "Prepares self-employed repair entrepreneurs and factory bench technicians to handle modern micro-electronic diagnostics and component replacements."
        },
        {
          id: "course-4",
          name: "IT Support, Graphic Design & Digital Freelancing",
          images: ["/uploads/project-it-freelancing-1.jpg", "/uploads/project-it-freelancing-2.jpg"],
          category: "Information Technology & Remote Work",
          duration: "3 Months (Multimedia Computer Lab)",
          targetMarket: "Corporate IT Support & International Freelance Platforms",
          highlights: "MS Workplace, IT hardware assembly, Adobe Graphic Suite, Upwork/Fiverr marketplace profile grooming.",
          description: "Equips local youth with digital literacy, computer hardware maintenance, and visual design skills to participate in the global digital gig economy."
        }
      ]
    }
  ]
};

// Starting content for one site: only its own business and offices, with SEO text derived from the business.
// Used until the admin saves for the first time (the PHP backend has no content.json yet).
export function defaultContentFor(site: SiteId): SiteContent {
  const config = SITES[site];
  const content = structuredClone(defaultContent);
  content.businesses = content.businesses.filter((b) => b.id === config.businessId);
  content.umbrella.offices = content.umbrella.offices.filter((o) => o.business === config.businessId);
  const business = content.businesses[0];
  if (business) {
    content.meta = {
      ...content.meta,
      title: `${business.name} — ${business.shortTitle} | ${content.umbrella.name}`,
      description: business.summary,
      keywords: config.keywords,
    };
  }
  return content;
}
