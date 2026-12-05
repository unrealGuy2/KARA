import { siteConfig, type EmailProviderId } from "@/config/siteConfig";
import { formatProjectBrief, type EnquiryPayload } from "./types";

export interface DeliveryRuntimeConfig {
  enabled: boolean;
  provider: EmailProviderId;
  recipientEmail: string | null;
}

export interface DeliveryResult {
  delivered: boolean;
  deliveryEnabled: boolean;
  message: string;
}

/**
 * Resolves enquiry delivery settings from siteConfig and server environment variables.
 * Keeps recipient addresses out of client bundles and leaves delivery disabled
 * until both a provider and recipient address are explicitly configured.
 */
export function getDeliveryRuntimeConfig(): DeliveryRuntimeConfig {
  const envRecipient = process.env.ENQUIRY_RECIPIENT_EMAIL?.trim() || null;
  const envProvider = (process.env.ENQUIRY_EMAIL_PROVIDER?.trim() ||
    siteConfig.enquiryDelivery.provider) as EmailProviderId;

  const enabled =
    siteConfig.enquiryDelivery.enabled &&
    Boolean(envRecipient) &&
    envProvider !== "none";

  return {
    enabled,
    provider: envProvider,
    recipientEmail: envRecipient,
  };
}

export async function deliverEnquiry(payload: EnquiryPayload): Promise<DeliveryResult> {
  const runtime = getDeliveryRuntimeConfig();
  const formattedBrief = formatProjectBrief(payload);

  if (!runtime.enabled || !runtime.recipientEmail) {
    return {
      delivered: false,
      deliveryEnabled: false,
      message:
        "Your project brief has been prepared locally. Automated email delivery is currently disabled until official recipient settings are configured.",
    };
  }

  // Provider integration hook (e.g. Resend HTTP API, SMTP relay, or webhook)
  // remains intentionally unimplemented until an official provider is selected.
  void formattedBrief;

  return {
    delivered: false,
    deliveryEnabled: false,
    message: `Delivery provider "${runtime.provider}" is not yet active. Please copy the prepared brief.`,
  };
}
