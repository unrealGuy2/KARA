import { NextResponse } from "next/server";
import { deliverEnquiry } from "@/lib/enquiry/delivery";
import {
  formatProjectBrief,
  normalizeEnquiryPayload,
  validateEnquiryPayload,
  type EnquiryApiResponse,
  type EnquiryPayload,
} from "@/lib/enquiry/types";

export async function POST(request: Request) {
  let body: Partial<EnquiryPayload>;

  try {
    body = (await request.json()) as Partial<EnquiryPayload>;
  } catch {
    return NextResponse.json(
      {
        status: "error",
        deliveryEnabled: false,
        preparedBrief: "",
        message: "Invalid enquiry request payload.",
      } satisfies EnquiryApiResponse,
      { status: 400 }
    );
  }

  const payload: EnquiryPayload = {
    organisation: String(body.organisation ?? ""),
    contactName: String(body.contactName ?? ""),
    email: String(body.email ?? ""),
    country: String(body.country ?? ""),
    enquiryType: String(body.enquiryType ?? ""),
    serviceArea: String(body.serviceArea ?? ""),
    deliverables: String(body.deliverables ?? ""),
    timeline: String(body.timeline ?? ""),
    brief: String(body.brief ?? ""),
  };

  const validationError = validateEnquiryPayload(payload);
  if (validationError) {
    return NextResponse.json(
      {
        status: "error",
        deliveryEnabled: false,
        preparedBrief: "",
        message: validationError,
      } satisfies EnquiryApiResponse,
      { status: 400 }
    );
  }

  const normalized = normalizeEnquiryPayload(payload);
  const preparedBrief = formatProjectBrief(normalized);
  const delivery = await deliverEnquiry(normalized);

  return NextResponse.json({
    status: delivery.delivered ? "sent" : "prepared_local",
    deliveryEnabled: delivery.deliveryEnabled,
    preparedBrief,
    message: delivery.message,
  } satisfies EnquiryApiResponse);
}
