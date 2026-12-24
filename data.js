/**
 * Centralized Business Configuration & Catalog Data
 * Edit this file to customize your brand name, contact details,
 * services, EDI document codes, pricing plans, and FAQs.
 */

window.EDI_DATA = {
  config: {
    brandName: "Xympli",
    brandSuffix: "",
    tagline: "AI • Integration • QA — Managed EDI & Partner Onboarding Services",
    email: "sales@xympli.example",
    phone: "+1 (800) 555-0194",
    location: "Remote Worldwide · US, EU & APAC Time Zones",
    supportHours: "24/7 Monitoring · Business Hours Onboarding",
    responseSla: "Under 2 business hours",
    copyrightYear: "2026"
  },

  metrics: [
    { value: "99.98%", label: "Message delivery uptime SLA" },
    { value: "24–72 hr", label: "Typical new partner mapping" },
    { value: "40+", label: "Supported ERP, WMS & cart apps" },
    { value: "24/7", label: "Live monitoring & 997 recovery" }
  ],

  heroSamples: {
    "850": {
      code: "850",
      name: "Purchase Order",
      direction: "Inbound",
      protocol: "AS2",
      standard: "ANSI X12 004010",
      partner: "Retail Partner Corp",
      latency: "140 ms",
      businessJson: `{
  "documentType": "PurchaseOrder",
  "poNumber": "PO-2026-88412",
  "orderDate": "2026-12-24",
  "shipTo": "DC #04 — Dallas, TX",
  "currency": "USD",
  "lineItems": [
    {
      "line": 1,
      "sku": "BL-4090-PRO",
      "gtin": "00812345678905",
      "qty": 120,
      "unitPrice": 42.50
    }
  ]
}`,
      ediRaw: `ISA*00*          *00*          *ZZ*RETAILPARTNER  *ZZ*XYMPLI         *261224*0830*U*00401*000004821*0*P*>~
GS*PO*RETAILPARTNER*XYMPLI*20261224*0830*4821*X*004010~
ST*850*0001~
BEG*00*NE*PO-2026-88412**20261224~
REF*DP*042~
DTM*010*20261229~
N1*ST*Dallas DC #04*92*0044~
PO1*1*120*EA*42.50*PE*VN*BL-4090-PRO*UP*00812345678905~
CTT*1~
SE*9*0001~
GE*1*4821~
IEA*1*000004821~`
    },
    "856": {
      code: "856",
      name: "Advance Ship Notice",
      direction: "Outbound",
      protocol: "SFTP",
      standard: "ANSI X12 004010",
      partner: "National Wholesale",
      latency: "185 ms",
      businessJson: `{
  "documentType": "AdvanceShipNotice",
  "shipmentId": "SHP-994021",
  "poNumber": "PO-2026-88412",
  "carrier": "UPS Freight (UPSN)",
  "tracking": "1Z999AA10123456784",
  "ssccPallet": "00008123450000001234",
  "totalCartons": 12,
  "shippedQty": 120
}`,
      ediRaw: `ISA*00*          *00*          *ZZ*XYMPLI         *ZZ*NATLWHOLESALE  *261224*1145*U*00401*000004822*0*P*>~
GS*SH*XYMPLI*NATLWHOLESALE*20261224*1145*4822*X*004010~
ST*856*0001~
BSN*00*SHP-994021*20261224*1145*0001~
HL*1**S~
TD1*CTN*12****G*480*LB~
TD5**2*UPSN*U*UPS FREIGHT~
REF*BM*BOL-77410~
HL*2*1*O~
PRF*PO-2026-88412~
HL*3*2*P~
MAN*GM*00008123450000001234~
HL*4*3*I~
LIN**VN*BL-4090-PRO*UP*00812345678905~
SN1**120*EA~
SE*14*0001~
GE*1*4822~
IEA*1*000004822~`
    },
    "810": {
      code: "810",
      name: "Invoice",
      direction: "Outbound",
      protocol: "AS2",
      standard: "ANSI X12 004010",
      partner: "Retail Partner Corp",
      latency: "120 ms",
      businessJson: `{
  "documentType": "Invoice",
  "invoiceNumber": "INV-2026-3091",
  "invoiceDate": "2026-12-25",
  "poNumber": "PO-2026-88412",
  "terms": "Net 30",
  "lineTotal": 5100.00,
  "tax": 0.00,
  "amountDue": 5100.00
}`,
      ediRaw: `ISA*00*          *00*          *ZZ*XYMPLI         *ZZ*RETAILPARTNER  *261225*0915*U*00401*000004823*0*P*>~
GS*IN*XYMPLI*RETAILPARTNER*20261225*0915*4823*X*004010~
ST*810*0001~
BIG*20261225*INV-2026-3091*20261224*PO-2026-88412~
ITD*01*3*****30~
IT1*1*120*EA*42.50*PE*VN*BL-4090-PRO*UP*00812345678905~
TDS*510000~
CTT*1~
SE*7*0001~
GE*1*4823~
IEA*1*000004823~`
    },
    "997": {
      code: "997",
      name: "Functional Ack",
      direction: "Bidirectional",
      protocol: "API",
      standard: "ANSI X12 004010",
      partner: "All Partners",
      latency: "42 ms",
      businessJson: `{
  "documentType": "FunctionalAcknowledgment",
  "ackGroup": "PO",
  "controlNumber": "4821",
  "status": "ACCEPTED",
  "setsIncluded": 1,
  "setsReceived": 1,
  "setsAccepted": 1,
  "errors": []
}`,
      ediRaw: `ISA*00*          *00*          *ZZ*XYMPLI         *ZZ*RETAILPARTNER  *261224*0831*U*00401*000004824*0*P*>~
GS*FA*XYMPLI*RETAILPARTNER*20261224*0831*4824*X*004010~
ST*997*0001~
AK1*PO*4821~
AK2*850*0001~
AK5*A~
AK9*A*1*1*1~
SE*6*0001~
GE*1*4824~
IEA*1*000004824~`
    }
  },

  services: [
    {
      id: "partner-onboarding",
      category: "Onboarding",
      title: "Trading Partner Onboarding",
      summary: "Fast, end-to-end onboarding for retailers, distributors, 3PLs, and marketplaces so you meet every partner's spec without delays or chargebacks.",
      turnaround: "3–7 days per partner",
      startingPrice: "$450 / partner",
      baseMonthlyImpact: 250,
      highlights: [
        "Implementation guide & spec gap analysis",
        "Test scripts, QA & compliance certification",
        "Coordinated cutover & production go-live"
      ],
      icon: "handshake"
    },
    {
      id: "mapping-translation",
      category: "Mapping",
      title: "EDI Mapping & Translation",
      summary: "Custom bidirectional maps between ANSI X12, UN/EDIFACT, TRADACOMS, XML, JSON, and flat-file CSV tailored to your exact business rules.",
      turnaround: "24–72 hrs per map",
      startingPrice: "$300 / map",
      baseMonthlyImpact: 200,
      highlights: [
        "Support for X12, EDIFACT, XML, JSON & CSV",
        "Cross-reference tables, UOM & tax logic",
        "Full validation rules & regression testing"
      ],
      icon: "arrows"
    },
    {
      id: "erp-integration",
      category: "Integration",
      title: "ERP, WMS & E-Commerce Integration",
      summary: "Eliminate manual re-keying by flowing orders, ASNs, inventory feeds, and invoices directly into your back-office software in real time.",
      turnaround: "1–3 weeks",
      startingPrice: "$1,200 setup",
      baseMonthlyImpact: 350,
      highlights: [
        "NetSuite, SAP, Dynamics 365, QuickBooks & Odoo",
        "Shopify, Amazon, WooCommerce & ShipStation",
        "REST/GraphQL webhooks, IDocs & database connectors"
      ],
      icon: "layers"
    },
    {
      id: "managed-edi",
      category: "Managed Ops",
      title: "Managed EDI Operations",
      summary: "Hand off day-to-day EDI administration to dedicated engineers who monitor queues, resolve exceptions, and reprocess documents proactively.",
      turnaround: "Same-day kickoff",
      startingPrice: "$499 / month",
      baseMonthlyImpact: 499,
      highlights: [
        "24/7 transmission & overdue 997 monitoring",
        "Root-cause error resolution & reprocessing",
        "Dedicated Slack/email engineer support channel"
      ],
      icon: "shield"
    },
    {
      id: "protocol-setup",
      category: "Integration",
      title: "AS2, SFTP, VAN & API Setup",
      summary: "Secure, encrypted transport setup including certificate management, MDN verification, firewall coordination, and zero-downtime migration.",
      turnaround: "1–2 business days",
      startingPrice: "$350 setup",
      baseMonthlyImpact: 120,
      highlights: [
        "AS2 with SHA-256 signing & auto cert rotation",
        "Dedicated SFTP/FTPS mailboxes & PGP encryption",
        "VAN migration to cut recurring mailbox fees"
      ],
      icon: "lock"
    },
    {
      id: "compliance-labels",
      category: "Compliance",
      title: "Compliance Testing & GS1-128 Labels",
      summary: "Prevent retailer chargebacks with validated EDI payloads, accurate SSCC-18 barcode labels, and full end-to-end production signoff.",
      turnaround: "2–5 business days",
      startingPrice: "$400 / suite",
      baseMonthlyImpact: 180,
      highlights: [
        "UCC-128 / GS1-128 shipping label generation",
        "ASN hierarchy & pallet/carton validation",
        "Chargeback audit & remediation checklist"
      ],
      icon: "check"
    },
    {
      id: "migration-rescue",
      category: "Managed Ops",
      title: "EDI Platform Migration & Rescue",
      summary: "Outgrown a legacy VAN or stuck with broken maps? We migrate active trading partners smoothly with parallel testing and zero order loss.",
      turnaround: "2–4 weeks",
      startingPrice: "Custom scope",
      baseMonthlyImpact: 300,
      highlights: [
        "Side-by-side map audit & cutover plan",
        "Zero-downtime parallel partner validation",
        "Historical archive export & documentation"
      ],
      icon: "refresh"
    },
    {
      id: "consulting-advisory",
      category: "Onboarding",
      title: "EDI Architecture & Troubleshooting",
      summary: "On-demand senior EDI engineering hours to debug failed transmissions, review partner specs, or design scalable multi-entity architecture.",
      turnaround: "Within 24 hrs",
      startingPrice: "$125 / hour",
      baseMonthlyImpact: 150,
      highlights: [
        "Fix urgent failed 850/856/810 transactions",
        "Vendor evaluation & RFP technical review",
        "Staff training & operational runbooks"
      ],
      icon: "wrench"
    }
  ],

  standardsTabs: [
    {
      id: "x12",
      label: "ANSI X12",
      description: "Most widely used EDI standard across North American retail, logistics, manufacturing, and 3PL distribution.",
      items: [
        { code: "850", name: "Purchase Order", group: "Order-to-Cash", direction: "Inbound" },
        { code: "855", name: "PO Acknowledgment", group: "Order-to-Cash", direction: "Outbound" },
        { code: "856", name: "Advance Ship Notice (ASN)", group: "Fulfillment", direction: "Outbound" },
        { code: "810", name: "Commercial Invoice", group: "Billing", direction: "Outbound" },
        { code: "997", name: "Functional Acknowledgment", group: "Control", direction: "Both" },
        { code: "846", name: "Inventory Inquiry / Advice", group: "Inventory", direction: "Both" },
        { code: "832", name: "Price / Sales Catalog", group: "Catalog", direction: "Outbound" },
        { code: "820", name: "Payment Order / Remittance", group: "Billing", direction: "Inbound" },
        { code: "860", name: "PO Change Request", group: "Order-to-Cash", direction: "Inbound" },
        { code: "940", name: "Warehouse Shipping Order", group: "3PL / WMS", direction: "Outbound" },
        { code: "945", name: "Warehouse Shipping Advice", group: "3PL / WMS", direction: "Inbound" },
        { code: "943", name: "Warehouse Stock Transfer", group: "3PL / WMS", direction: "Outbound" },
        { code: "944", name: "Warehouse Transfer Receipt", group: "3PL / WMS", direction: "Inbound" },
        { code: "204", name: "Motor Carrier Load Tender", group: "Transportation", direction: "Outbound" },
        { code: "214", name: "Shipment Status Message", group: "Transportation", direction: "Inbound" },
        { code: "210", name: "Freight Details & Invoice", group: "Transportation", direction: "Inbound" }
      ]
    },
    {
      id: "edifact",
      label: "UN/EDIFACT",
      description: "International EDI standard powering European, UK, and global supply chains and automotive networks.",
      items: [
        { code: "ORDERS", name: "Purchase Order Message", group: "Order-to-Cash", direction: "Inbound" },
        { code: "ORDRSP", name: "Order Response", group: "Order-to-Cash", direction: "Outbound" },
        { code: "DESADV", name: "Despatch Advice", group: "Fulfillment", direction: "Outbound" },
        { code: "INVOIC", name: "Invoice Message", group: "Billing", direction: "Outbound" },
        { code: "CONTRL", name: "Syntax & Service Report", group: "Control", direction: "Both" },
        { code: "RECADV", name: "Receiving Advice", group: "Fulfillment", direction: "Inbound" },
        { code: "INVRPT", name: "Inventory Report", group: "Inventory", direction: "Both" },
        { code: "PRICAT", name: "Price / Sales Catalogue", group: "Catalog", direction: "Outbound" },
        { code: "REMADV", name: "Remittance Advice", group: "Billing", direction: "Inbound" },
        { code: "IFTMIN", name: "Transport Instruction", group: "Logistics", direction: "Outbound" }
      ]
    },
    {
      id: "ecosystems",
      label: "Protocols & ERPs",
      description: "We connect seamlessly with your existing ERP, WMS, e-commerce storefronts, and transport channels.",
      items: [
        { code: "AS2", name: "Applicability Statement 2 (MDN)", group: "Transport", direction: "Encrypted" },
        { code: "SFTP", name: "SSH File Transfer Protocol", group: "Transport", direction: "Encrypted" },
        { code: "API", name: "REST / JSON Webhooks", group: "Modern EDI", direction: "Real-time" },
        { code: "VAN", name: "Value-Added Network Interconnect", group: "Transport", direction: "Managed" },
        { code: "NS", name: "Oracle NetSuite", group: "ERP", direction: "Connector" },
        { code: "SAP", name: "SAP S/4HANA & Business One", group: "ERP", direction: "IDoc / API" },
        { code: "D365", name: "Microsoft Dynamics 365", group: "ERP", direction: "Connector" },
        { code: "QB", name: "QuickBooks Online & Enterprise", group: "Accounting", direction: "Sync" },
        { code: "SHP", name: "Shopify & Shopify Plus", group: "E-Commerce", direction: "Webhook" },
        { code: "AMZ", name: "Amazon Vendor & Seller Central", group: "Marketplace", direction: "EDI / API" }
      ]
    },
    {
      id: "industries",
      label: "Industries",
      description: "Specialized workflows built around partner mandates, compliance deadlines, and high-volume shipping cycles.",
      items: [
        { code: "RET", name: "Retail & Wholesale Distribution", group: "Core Vertical", direction: "850/856/810" },
        { code: "3PL", name: "Third-Party Logistics & Warehousing", group: "Core Vertical", direction: "940/945/944" },
        { code: "MFG", name: "Manufacturing & Industrial", group: "Core Vertical", direction: "830/856/810" },
        { code: "CPG", name: "Food, Beverage & CPG", group: "Core Vertical", direction: "GS1-128 / Lot" },
        { code: "TRN", name: "Freight, Trucking & Brokers", group: "Core Vertical", direction: "204/214/210" },
        { code: "ECO", name: "Omnichannel E-Commerce Brands", group: "Core Vertical", direction: "Dropship EDI" }
      ]
    }
  ],

  steps: [
    {
      number: "01",
      title: "Submit Your Scope",
      duration: "5 minutes",
      description: "Pick the EDI services, trading partners, document types, and ERP you use. An EDI engineer reviews your specs the same day."
    },
    {
      number: "02",
      title: "Connect & Build Maps",
      duration: "24–72 hours",
      description: "We configure AS2/SFTP/API credentials, certificates, cross-references, and bidirectional maps tailored to your exact data layout."
    },
    {
      number: "03",
      title: "Test & Certify Partners",
      duration: "2–5 days",
      description: "We execute end-to-end test POs, ASNs, labels, and invoices alongside your trading partner until every check passes cleanly."
    },
    {
      number: "04",
      title: "Go Live & Monitor 24/7",
      duration: "Ongoing SLA",
      description: "Flip to production with zero order disruption. Our team watches 997 acknowledgments, handles exceptions, and onboards new partners fast."
    }
  ],

  plans: [
    {
      id: "project",
      name: "Starter / Project",
      badge: "Pay per task",
      description: "Best for one-off partner onboarding, custom map builds, troubleshooting, or short-term EDI work.",
      monthlyPrice: 0,
      annualPrice: 0,
      customPriceLabel: "From $300",
      billingNote: "one-time per map or onboarding",
      cta: "Start a Project",
      featured: false,
      features: [
        "Single or batch EDI map development",
        "AS2, SFTP, FTPS, or API connection setup",
        "Partner test scripts & certification help",
        "Detailed mapping documentation & handoff",
        "30-day post-go-live warranty support"
      ]
    },
    {
      id: "growth",
      name: "Growth Managed EDI",
      badge: "Most Popular",
      description: "Hands-off managed EDI for growing suppliers, brands, and 3PLs trading with active retail or wholesale partners.",
      monthlyPrice: 599,
      annualPrice: 499,
      billingNote: "per month · up to 5 active partners",
      cta: "Start Growth Plan",
      featured: true,
      features: [
        "Everything in Starter, fully managed",
        "24/7 transmission & overdue 997 alerts",
        "Same-day error resolution & reprocessing",
        "ERP / WMS / e-commerce integration sync",
        "Unlimited email & Slack engineer support",
        "Monthly SLA health & volume report"
      ]
    },
    {
      id: "enterprise",
      name: "Enterprise Dedicated",
      badge: "Custom SLA",
      description: "High-volume, multi-ERP infrastructure with dedicated EDI architects, custom SLAs, and rapid partner rollout.",
      monthlyPrice: 1490,
      annualPrice: 1250,
      billingNote: "starting / month · 15+ partners",
      cta: "Request Enterprise Scope",
      featured: false,
      features: [
        "Dedicated senior EDI solutions engineer",
        "Priority 15-min critical incident response",
        "Multi-entity X12, EDIFACT, XML & API hubs",
        "Legacy VAN migration & chargeback audits",
        "Custom security review & DPA / NDA support"
      ]
    }
  ],

  useCases: [
    {
      sector: "Consumer Goods & Wholesale",
      challenge: "Retailer mandate requiring X12 850, 856, 810, and GS1-128 labels within 3 weeks.",
      outcome: "Automated directly with NetSuite in 9 business days with zero onboarding chargebacks."
    },
    {
      sector: "3PL & Fulfillment Warehouse",
      challenge: "Manual CSV uploads across 8 brand clients causing delayed shipments and inventory drift.",
      outcome: "Standardized 940/945/846/944 flows over SFTP & API, cutting order processing time by 82%."
    },
    {
      sector: "Global Manufacturing",
      challenge: "High recurring VAN fees and slow ticket response across mixed X12 & EDIFACT partners.",
      outcome: "Migrated 22 active partners to direct AS2/SFTP connections with 24/7 managed monitoring."
    }
  ],

  faqs: [
    {
      q: "How quickly can we start EDI work with you?",
      a: "You can submit your service request right on this page in under two minutes. An EDI engineer reviews your trading partner list and replies within 2 business hours with a fixed timeline and quote. Simple maps and troubleshooting typically begin the same or next business day."
    },
    {
      q: "Do we need our own EDI software or VAN account?",
      a: "No. We can work inside your existing EDI platform (like Cleo, SPS Commerce, TrueCommerce, Boomi, or MuleSoft) OR provide a fully managed EDI gateway with AS2, SFTP, and API connectivity included—saving you from expensive software licenses."
    },
    {
      q: "Which EDI standards and document types do you support?",
      a: "We support ANSI X12 (all common versions including 004010 and 005010), UN/EDIFACT, TRADACOMS, XML, JSON, and custom flat-file CSVs. Common documents include 850, 855, 856, 810, 997, 846, 832, 940, 945, 943, 944, 204, 214, and 210."
    },
    {
      q: "Can you integrate EDI with our ERP, WMS, or online store?",
      a: "Yes. We regularly integrate with NetSuite, SAP, Microsoft Dynamics 365, QuickBooks, Odoo, Shopify, Amazon Vendor/Seller Central, WooCommerce, and custom REST APIs or SQL databases."
    },
    {
      q: "Can I hire you for just one partner or one broken map?",
      a: "Absolutely. Our Starter / Project model covers single-partner onboarding, one-off map fixes, certificate renewals, or urgent production debugging—with no long-term lock-in."
    },
    {
      q: "How do you keep our trading partner data secure?",
      a: "All transmissions use encrypted channels (AS2 with SHA-256 signing & MDN receipts, SFTP/SSH, FTPS, or TLS 1.3 APIs). We support NDAs, least-privilege credential handling, and role-based access for every engagement."
    }
  ],

  articles: [
    {
      id: "x12-core-retail-flow",
      type: "Guide & Blog",
      theme: "blue",
      readTime: "6 min read",
      date: "Dec 2026",
      author: "Xympli Integration Team",
      title: "ANSI X12 850, 856 & 810 Explained: The Core Retail EDI Flow",
      excerpt: "A plain-English walkthrough of how purchase orders, advance ship notices, invoices, and 997 acknowledgments move from buyer to warehouse to accounting.",
      tags: ["850", "856", "810", "997"],
      relatedService: "partner-onboarding",
      relatedDocs: ["850", "856", "810", "997"],
      body: [
        { type: "p", text: "Almost every retail and wholesale EDI project starts with the same four transaction sets. Once you understand how they hand off to one another, onboarding a new buyer becomes much more predictable." },
        { type: "h", text: "1. The 850 Purchase Order (Inbound)" },
        { type: "p", text: "Your trading partner sends an 850 whenever they want to buy stock. It carries the PO number, ship-to DC, requested delivery dates, item identifiers (SKU/UPC/GTIN), quantities, and unit prices. Your EDI mapper validates it and creates a sales order inside your ERP or WMS." },
        { type: "h", text: "2. The 997 Functional Acknowledgment (Control)" },
        { type: "p", text: "Think of the 997 as a read-receipt for syntax. It confirms whether your partner's document arrived cleanly and passed structural X12 validation—or pinpoints the exact segment where an error occurred." },
        { type: "h", text: "3. The 856 Advance Ship Notice (Outbound)" },
        { type: "p", text: "Before the truck reaches the warehouse dock, the 856 tells the buyer exactly what is inside every pallet and carton, linked to SSCC-18 (GS1-128) barcode labels. Accurate hierarchical levels (Shipment → Order → Tare/Pack → Item) are critical to avoid chargebacks." },
        { type: "h", text: "4. The 810 Invoice (Outbound)" },
        { type: "p", text: "Once shipped, the 810 transmits quantities, prices, freight allowances, and payment terms straight into your partner's AP system so invoices get approved and paid faster." },
        { type: "tip", text: "Always validate PO-to-ASN-to-Invoice quantity and price alignment during QA testing before going live with a retail partner." }
      ]
    },
    {
      id: "story-3pl-automation",
      type: "Client Story",
      theme: "teal",
      readTime: "4 min read",
      date: "Dec 2026",
      author: "Xympli Case Story",
      title: "How a Multi-Brand 3PL Cut Order Processing Time by 82% With 940/945 Automation",
      excerpt: "Replacing daily spreadsheet uploads across 8 fulfillment clients with automated SFTP & REST API EDI workflows removed manual bottlenecks ahead of peak season.",
      tags: ["940", "945", "846", "SFTP"],
      relatedService: "erp-integration",
      relatedDocs: ["940", "945", "846"],
      body: [
        { type: "p", text: "Note: Representative engagement story illustrating typical Xympli workflows and outcomes." },
        { type: "h", text: "The Challenge" },
        { type: "p", text: "A regional 3PL warehouse was manually downloading CSV order sheets from email attachments and re-keying them into its WMS for eight growing CPG brands. Picking delays, typoed ship-to addresses, and stale inventory counts peaked every Friday afternoon." },
        { type: "h", text: "The Solution" },
        { type: "p", text: "Xympli standardized inbound 940 Warehouse Shipping Orders, outbound 945 Warehouse Shipping Advice, and twice-daily 846 Inventory Advice feeds through a single reusable canonical JSON layout connected to the WMS API." },
        { type: "list", items: [
          "Unified SFTP & API ingestion with automated duplicate PO checks",
          "Real-time tracking & carton-level confirmation via outbound 945",
          "Automated 997 monitoring alerts routed to operations before SLA misses"
        ] },
        { type: "h", text: "The Result" },
        { type: "p", text: "Average order-to-pick intake dropped from hours to under two minutes, saving 82% of manual processing time while onboarding new brand clients in days instead of weeks." },
        { type: "tip", text: "Building one canonical internal format lets a 3PL reuse 80% of its WMS mapping logic for every future brand client." }
      ]
    },
    {
      id: "asn-rejection-playbook",
      type: "Troubleshooting",
      theme: "amber",
      readTime: "5 min read",
      date: "Nov 2026",
      author: "Xympli QA Engineering",
      title: "Why Retailers Reject Your 856 ASN (And How to Stop Chargebacks)",
      excerpt: "The five most frequent ASN compliance errors—from broken HL loops to late transmission timing—and the QA checklist we run before every cutover.",
      tags: ["856", "GS1-128", "QA"],
      relatedService: "compliance-labels",
      relatedDocs: ["856", "997"],
      body: [
        { type: "p", text: "The 856 Advance Ship Notice causes more vendor chargebacks than any other EDI document. Even a tiny mismatch between the physical carton label and the electronic payload can trigger an automatic fee." },
        { type: "h", text: "Top 5 Root Causes We Fix" },
        { type: "list", items: [
          "Broken HL hierarchy: Parent/child IDs skip or loop out of order (SOPI vs. SOTPI).",
          "SSCC-18 mismatch: The 20-digit MAN*GM value in the EDI file does not match the scanned GS1-128 barcode.",
          "Missing or invalid carrier SCAC codes in TD5 segments.",
          "Sending the ASN too late—after the shipment has already arrived at the DC dock.",
          "Item qualifier drift: Sending internal SKU without the required UPC/GTIN code."
        ] },
        { type: "h", text: "Prevention Checklist" },
        { type: "p", text: "Run automated schema and cross-field validation inside your QA pipeline before outbound 856 files ever leave your gateway. Compare every carton's weight, count, and SSCC barcode directly against the packing scan." },
        { type: "tip", text: "Flag outbound ASNs missing an accepted 997 within 30 minutes so warehouse teams can correct errors while the truck is still in transit." }
      ]
    },
    {
      id: "as2-sftp-api-van-guide",
      type: "Guide & Blog",
      theme: "indigo",
      readTime: "5 min read",
      date: "Nov 2026",
      author: "Xympli Architecture Team",
      title: "AS2 vs. SFTP vs. REST API vs. VAN: Choosing the Right EDI Transport",
      excerpt: "Compare security, cost, certificate maintenance, and real-time speed so you can pick the best transport protocol for each trading partner.",
      tags: ["AS2", "SFTP", "API", "VAN"],
      relatedService: "protocol-setup",
      relatedDocs: ["AS2", "SFTP", "API"],
      body: [
        { type: "p", text: "Transport is the pipe that carries your EDI files. Choosing the right one affects reliability, monthly mailbox costs, and how fast new partners can connect." },
        { type: "h", text: "AS2 (Applicability Statement 2)" },
        { type: "p", text: "The retail industry standard for direct encrypted B2B transfers over HTTP/HTTPS. Includes signed MDN receipts for non-repudiation and zero per-kilo-character VAN fees—just plan ahead for annual SSL/encryption certificate rotations." },
        { type: "h", text: "SFTP / FTPS" },
        { type: "p", text: "Simple, firewall-friendly, and universally supported by 3PLs, ERPs, and smaller suppliers. Ideal when partners prefer scheduled polling over maintaining live MDN endpoints." },
        { type: "h", text: "REST API & Webhooks" },
        { type: "p", text: "Best for modern e-commerce, WMS, and real-time inventory sync where JSON webhooks replace batch file drops." },
        { type: "h", text: "VAN (Value-Added Network)" },
        { type: "p", text: "Useful when a large enterprise partner only interconnects via a specific VAN. However, routing every partner through a VAN can become expensive at high monthly document volumes." },
        { type: "tip", text: "Many growing brands use a hybrid hub: direct AS2 for major retailers, SFTP for 3PLs, and REST APIs into their ERP." }
      ]
    },
    {
      id: "story-van-migration",
      type: "Client Story",
      theme: "slate",
      readTime: "6 min read",
      date: "Oct 2026",
      author: "Xympli Case Story",
      title: "Migrating 22 Active Trading Partners Off a Legacy VAN With Zero Lost POs",
      excerpt: "How parallel shadow testing, clear rollback steps, and staged AS2/SFTP cutovers helped a manufacturer cut recurring EDI fees while boosting uptime.",
      tags: ["Migration", "AS2", "X12", "EDIFACT"],
      relatedService: "migration-rescue",
      relatedDocs: ["850", "856", "810", "ORDERS"],
      body: [
        { type: "p", text: "Note: Representative engagement story illustrating typical Xympli migration execution." },
        { type: "h", text: "The Challenge" },
        { type: "p", text: "A mid-market industrial manufacturer was paying escalating per-document VAN fees while waiting days for support tickets whenever a partner changed a segment. They needed out—without risking missed shipments during production." },
        { type: "h", text: "Our Staged Cutover Plan" },
        { type: "list", items: [
          "Audited all 22 active partner specs across both ANSI X12 and UN/EDIFACT",
          "Rebuilt maps with automated regression test suites using historical production payloads",
          "Ran parallel shadow validation comparing legacy vs. new outputs field-by-field",
          "Cut partners over in low-risk waves of 3–4 per week with instant rollback readiness"
        ] },
        { type: "h", text: "The Outcome" },
        { type: "p", text: "All 22 trading partners moved cleanly onto direct AS2 and SFTP connections with zero lost purchase orders, transparent monthly pricing, and 24/7 engineer monitoring." },
        { type: "tip", text: "Never do a big-bang cutover for 15+ partners on the same day. Wave migrations protect cash flow and simplify debugging." }
      ]
    },
    {
      id: "understanding-997-acks",
      type: "Guide & Blog",
      theme: "blue",
      readTime: "4 min read",
      date: "Oct 2026",
      author: "Xympli Integration Team",
      title: "What a 997 Functional Acknowledgment Really Tells You (And What It Doesn't)",
      excerpt: "Understand AK5/AK9 status codes (A, E, R) and learn why pairing 997 monitoring with ERP-level business validation stops silent order failures.",
      tags: ["997", "CONTRL", "Monitoring"],
      relatedService: "managed-edi",
      relatedDocs: ["997", "CONTRL"],
      body: [
        { type: "p", text: "Many teams treat an accepted 997 as proof that an order is being fulfilled or an invoice will be paid. In reality, a 997 only confirms the message's structural EDI syntax." },
        { type: "h", text: "Reading AK5 / AK9 Status Codes" },
        { type: "list", items: [
          "A (Accepted): Structural syntax passed all envelope and segment rules.",
          "E (Accepted with Errors): Received, but minor syntax warnings were logged—fix before the partner tightens enforcement.",
          "R (Rejected): Structural error prevented processing. Check AK3/AK4 segments for the exact bad line and retransmit."
        ] },
        { type: "h", text: "What a 997 Does NOT Guarantee" },
        { type: "p", text: "It does not confirm the SKU exists in the buyer's catalog, that pricing matches the contract, or that the ERP imported the order without a business-rule exception. That is why pairing 997 tracking with automated ERP reconciliation alerts matters." },
        { type: "tip", text: "For UN/EDIFACT trading partners in Europe or APAC, the equivalent control message is CONTRL." }
      ]
    }
  ]
};
