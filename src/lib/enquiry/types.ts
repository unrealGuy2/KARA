export interface EnquiryPayload {
  organisation: string;
  contactName: string;
  email: string;
  country: string;
  enquiryType: string;
  serviceArea: string;
  deliverables: string;
  timeline: string;
  brief: string;
}

export type EnquirySubmissionState = "prepared_local" | "sent" | "error";

export interface EnquiryApiResponse {
  status: EnquirySubmissionState;
  deliveryEnabled: boolean;
  preparedBrief: string;
  message: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function normalizeEnquiryPayload(payload: EnquiryPayload): EnquiryPayload {
  return {
    organisation: payload.organisation.trim(),
    contactName: payload.contactName.trim(),
    email: payload.email.trim(),
    country: payload.country.trim(),
    enquiryType: payload.enquiryType.trim(),
    serviceArea: payload.serviceArea.trim(),
    deliverables: payload.deliverables.trim(),
    timeline: payload.timeline.trim(),
    brief: payload.brief.trim(),
  };
}

export function validateEnquiryPayload(payload: EnquiryPayload): string | null {
  const clean = normalizeEnquiryPayload(payload);

  if (
    !clean.organisation ||
    !clean.contactName ||
    !clean.email ||
    !clean.country ||
    !clean.enquiryType ||
    !clean.serviceArea ||
    !clean.brief
  ) {
    return "Please complete all required fields before preparing your enquiry.";
  }

  if (!EMAIL_PATTERN.test(clean.email)) {
    return "Please enter a valid work email address.";
  }

  return null;
}

export function formatProjectBrief(payload: EnquiryPayload): string {
  const clean = normalizeEnquiryPayload(payload);
  return [
    `KARA — ${clean.enquiryType}`,
    `Organisation: ${clean.organisation}`,
    `Contact: ${clean.contactName} (${clean.email})`,
    `Country: ${clean.country}`,
    `Required Technical Support: ${clean.serviceArea}`,
    `Expected Deliverables: ${clean.deliverables || "Not specified"}`,
    `Target Timeline: ${clean.timeline || "Not specified"}`,
    `Project Scope / Location Context:\n${clean.brief}`,
  ].join("\n");
}
