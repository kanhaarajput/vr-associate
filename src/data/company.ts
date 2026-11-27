export interface ServiceItem {
  id: string;
  title: string;
  category: string;
  shortDesc: string;
  points: string[];
  icon: string;
}

export const COMPANY_DETAILS = {
  name: "VR ASSOCIATES",
  category: "Labour Law & Compliance Consultancy",
  tagline: "Your Trusted Compliance Partner for Businesses",
  headline: "Complete Business Compliance & Registration Services Under One Roof",
  subheadline: "End-to-end support for EPFO, ESIC, GST, Labour Laws and all Business Registrations & Licences.",
  phones: [
    { display: "+91 9220948999", raw: "9220948999", whatsapp: "919220948999" },
    { display: "+91 9667999571", raw: "9667999571", whatsapp: "919667999571" },
  ],
  email: "vrassociates8899@gmail.com",
  disclaimer: "Disclaimer: The information provided on this website is for general informational purposes only and does not constitute formal legal advice. Requirements and procedures may vary based on business nature and state jurisdictions."
};

export const SERVICES: ServiceItem[] = [
  {
    id: "epfo",
    title: "EPFO (PF) Services",
    category: "Social Security",
    shortDesc: "Complete provident fund compliance, employee registration, and monthly returns management.",
    points: [
      "New Establishment Registration",
      "Monthly Challan Generation",
      "ECR Filing & Payment",
      "Annual Return & Compliance Support"
    ],
    icon: "Users"
  },
  {
    id: "esic",
    title: "ESIC Services",
    category: "Social Security",
    shortDesc: "Comprehensive employee state insurance compliance, coverage, and return filing.",
    points: [
      "ESIC Registration & Code Generation",
      "Monthly Challan Preparation",
      "Half-yearly / Annual Return Filing",
      "Employee Coverage & Pehchan Card Assistance"
    ],
    icon: "ShieldCheck"
  },
  {
    id: "payroll-hr",
    title: "Payroll & HR Services",
    category: "Human Resources",
    shortDesc: "Accurate end-to-end payroll computation, pay slips, and statutory employee records.",
    points: [
      "Accurate Payroll Processing",
      "Custom Monthly Salary Sheet",
      "Digital Salary Slip Generation",
      "Employee Documentation & Record Keeping"
    ],
    icon: "Calculator"
  },
  {
    id: "labour-law",
    title: "Labour Law Consultancy",
    category: "Legal & Advisory",
    shortDesc: "Strategic compliance management, audit readiness, and statutory registers maintenance.",
    points: [
      "Comprehensive Compliance Management",
      "Statutory Registers & Periodic Returns",
      "Labour Inspections & Advisory Support",
      "Contract Labour & Minimum Wages Advisory"
    ],
    icon: "Gavel"
  },
  {
    id: "gst",
    title: "GST Services",
    category: "Taxation",
    shortDesc: "Timely Goods & Services Tax registration, routine filings, and advisory solutions.",
    points: [
      "GST Registration for Proprietorships/Firms/Companies",
      "Monthly & Quarterly Return Filing (GSTR-1, 3B, 9)",
      "Input Tax Credit (ITC) Reconciliation",
      "GST Compliance & Notice Advisory"
    ],
    icon: "Receipt"
  },
  {
    id: "psara",
    title: "PSARA Licence",
    category: "Licensing",
    shortDesc: "Specialized assistance in securing Private Security Agencies Regulation Act licences.",
    points: [
      "PSARA Eligibility Check & Documentation",
      "Controlling Authority Liaison",
      "Security Guard Training MoUs Guidance",
      "Licence Issuance & Renewal Support"
    ],
    icon: "ShieldAlert"
  },
  {
    id: "shop-establishment",
    title: "Shop & Establishment",
    category: "State Registration",
    shortDesc: "Mandatory commercial premises licensing across Delhi, Uttar Pradesh, Haryana and other states.",
    points: [
      "Commercial Establishment Registration",
      "Delhi, UP, Haryana & Multi-State Coverage",
      "Timely Renewals & Amendments",
      "Statutory Display Records & Notices"
    ],
    icon: "Store"
  },
  {
    id: "other-licences",
    title: "Other Business Registrations & Licences",
    category: "Registrations",
    shortDesc: "One-stop assistance for vital corporate and regulatory certifications.",
    points: [
      "MSME / Udyam Registration",
      "FSSAI Food Safety Licence",
      "Municipal Trade Licence",
      "Other Statutory Local Body Registrations"
    ],
    icon: "FileCheck2"
  }
];

export const WHY_CHOOSE_US = [
  {
    title: "Professional & Reliable Support",
    desc: "Rigorous attention to detail ensures your statutory filings and documents are accurate and verified."
  },
  {
    title: "Timely Compliance Management",
    desc: "Proactive scheduling and reminder workflows protect your enterprise from hefty penalties and notices."
  },
  {
    title: "Experienced Advisory Team",
    desc: "Direct guidance from compliance practitioners proficient in central and state labour legislations."
  },
  {
    title: "Multi-Service Solution",
    desc: "From PF, ESIC to GST, Payroll, and specialized licences—all managed comprehensively under one roof."
  },
  {
    title: "Dedicated Client Assistance",
    desc: "Accessible and responsive consultants ready over phone, WhatsApp, and email whenever you need clarity."
  }
];

export const WORK_PROCESS = [
  {
    step: "01",
    title: "Understand Business Requirements",
    desc: "We analyze your entity type, headcount, sector, and commercial scope to outline all mandatory compliances."
  },
  {
    step: "02",
    title: "Identify Compliance Requirements",
    desc: "Clear mapping of central, state, and municipal regulations applicable to your specific operations."
  },
  {
    step: "03",
    title: "Documentation & Preparation",
    desc: "Assisting in compiling, verifying, and formatting requisite KYC, registers, and statutory papers."
  },
  {
    step: "04",
    title: "Registration & Filing Assistance",
    desc: "Executing portal submissions, challan payments, and department coordination seamlessly."
  },
  {
    step: "05",
    title: "Ongoing Compliance Support",
    desc: "Regular monthly payroll reconciliations, periodic returns, and compliance health checks."
  }
];
