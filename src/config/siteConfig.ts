export interface NavLink {
  label: string;
  href: string;
}

export type EmailProviderId = "none" | "resend" | "smtp" | "webhook";

export interface EnquiryDeliveryConfig {
  /**
   * Keep false until an official recipient email and email provider
   * are configured in server environment variables.
   */
  enabled: boolean;
  provider: EmailProviderId;
  recipientConfigured: boolean;
}

export interface SiteConfig {
  companyName: string;
  metaTitle: string;
  metaDescription: string;
  logo: {
    src: string | null;
    alt: string;
    naturalWidth: number;
    naturalHeight: number;
  };
  enquiryDelivery: EnquiryDeliveryConfig;
  navigation: NavLink[];
  primaryCta: NavLink;
  enquiryTypes: readonly string[];
  enquiryServices: readonly string[];
}

export const siteConfig: SiteConfig = {
  companyName: "KARA",
  metaTitle: "KARA — Geospatial Delivery Partner",
  metaDescription:
    "KARA is a geospatial delivery partner providing remote sensing analysis, spatial data processing, GIS development and environmental intelligence.",
  logo: {
    src: "/brand/kara-logo-web.png",
    alt: "KARA",
    naturalWidth: 636,
    naturalHeight: 988,
  },
  enquiryDelivery: {
    enabled: false,
    provider: "none",
    recipientConfigured: false,
  },
  navigation: [
    { label: "Home", href: "/" },
    { label: "Partnerships", href: "#partnerships" },
    { label: "Solutions", href: "#solutions" },
    { label: "Demonstrations", href: "#demonstrations" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ],
  primaryCta: {
    label: "Technical Partnerships",
    href: "#partnerships",
  },
  enquiryTypes: ["Technical Partnership", "Direct Project"],
  enquiryServices: [
    "Remote sensing and change detection",
    "GIS development and spatial workflows",
    "Terrain and environmental analysis",
    "Monitoring and reporting",
    "Site intelligence assessment",
    "Land change intelligence",
    "Forestry and vegetation intelligence",
    "Agricultural land intelligence (project-specific)",
  ],
};
