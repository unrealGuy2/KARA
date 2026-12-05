"use client";

import { useEffect, useState, type FormEvent } from "react";
import { siteConfig } from "@/config/siteConfig";
import {
  formatProjectBrief,
  validateEnquiryPayload,
  type EnquiryApiResponse,
  type EnquiryPayload,
  type EnquirySubmissionState,
} from "@/lib/enquiry/types";
import { Button } from "@/components/primitives/Button/Button";
import styles from "./EnquiryForm.module.scss";

const initialState: EnquiryPayload = {
  organisation: "",
  contactName: "",
  email: "",
  country: "",
  enquiryType: "",
  serviceArea: "",
  deliverables: "",
  timeline: "",
  brief: "",
};

export function EnquiryForm() {
  const [form, setForm] = useState<EnquiryPayload>(initialState);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionState, setSubmissionState] =
    useState<EnquirySubmissionState | null>(null);
  const [preparedBrief, setPreparedBrief] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const deliveryEnabled = siteConfig.enquiryDelivery.enabled;

  useEffect(() => {
    const syncEnquiryType = () => {
      const selectedType =
        window.location.hash === "#technical-partnership-form"
          ? "Technical Partnership"
          : window.location.hash === "#direct-client-form"
            ? "Direct Project"
            : null;

      if (selectedType) {
        setForm((current) => ({ ...current, enquiryType: selectedType }));
      }
    };

    const handleEnquiryPath = (event: Event) => {
      if (
        event instanceof CustomEvent &&
        typeof event.detail === "string" &&
        siteConfig.enquiryTypes.includes(event.detail)
      ) {
        setForm((current) => ({ ...current, enquiryType: event.detail }));
      }
    };

    syncEnquiryType();
    window.addEventListener("hashchange", syncEnquiryType);
    window.addEventListener("kara:enquiry-path", handleEnquiryPath);
    return () => {
      window.removeEventListener("hashchange", syncEnquiryType);
      window.removeEventListener("kara:enquiry-path", handleEnquiryPath);
    };
  }, []);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setCopied(false);

    const validationError = validateEnquiryPayload(form);
    if (validationError) {
      setError(validationError);
      return;
    }

    setError(null);

    if (!deliveryEnabled) {
      setPreparedBrief(formatProjectBrief(form));
      setSubmissionState("prepared_local");
      setStatusMessage(
        "This brief has been prepared locally and has not been sent electronically. Automated email delivery is disabled until KARA's official recipient and provider are configured."
      );
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = (await response.json()) as EnquiryApiResponse;

      if (!response.ok || data.status === "error") {
        setError(data.message || "Unable to prepare your enquiry. Please try again.");
        return;
      }

      setPreparedBrief(data.preparedBrief || formatProjectBrief(form));
      setSubmissionState(data.status);
      setStatusMessage(data.message);
    } catch {
      setPreparedBrief(formatProjectBrief(form));
      setSubmissionState("prepared_local");
      setStatusMessage(
        "Unable to reach the enquiry endpoint. Your brief has been prepared locally and has not been sent."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopy = async () => {
    if (!preparedBrief || typeof navigator === "undefined" || !navigator.clipboard) {
      return;
    }
    try {
      await navigator.clipboard.writeText(preparedBrief);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className={styles.wrapper} id="contact-form">
      <span
        id="technical-partnership-form"
        className={styles.anchorTarget}
        aria-hidden="true"
      />
      <span
        id="direct-client-form"
        className={styles.anchorTarget}
        aria-hidden="true"
      />
      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        <div className={styles.rowTwo}>
          <div className={styles.field}>
            <label htmlFor="kara-organisation" className={styles.label}>
              Organisation <span aria-hidden="true">*</span>
            </label>
            <input
              id="kara-organisation"
              name="organisation"
              type="text"
              required
              value={form.organisation}
              onChange={(e) => setForm({ ...form, organisation: e.target.value })}
              placeholder="Company or institution name"
              className={styles.input}
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="kara-name" className={styles.label}>
              Contact Name <span aria-hidden="true">*</span>
            </label>
            <input
              id="kara-name"
              name="contactName"
              type="text"
              required
              value={form.contactName}
              onChange={(e) => setForm({ ...form, contactName: e.target.value })}
              placeholder="Full name"
              className={styles.input}
            />
          </div>
        </div>

        <div className={styles.rowTwo}>
          <div className={styles.field}>
            <label htmlFor="kara-email" className={styles.label}>
              Work Email <span aria-hidden="true">*</span>
            </label>
            <input
              id="kara-email"
              name="email"
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="name@organisation.com"
              className={styles.input}
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="kara-country" className={styles.label}>
              Country <span aria-hidden="true">*</span>
            </label>
            <input
              id="kara-country"
              name="country"
              type="text"
              required
              value={form.country}
              onChange={(e) => setForm({ ...form, country: e.target.value })}
              placeholder="Country where the project is based"
              className={styles.input}
            />
          </div>
        </div>

        <div className={styles.rowTwo}>
          <div className={styles.field}>
            <label htmlFor="kara-enquiry-type" className={styles.label}>
              Enquiry Path <span aria-hidden="true">*</span>
            </label>
            <select
              id="kara-enquiry-type"
              name="enquiryType"
              required
              value={form.enquiryType}
              onChange={(e) => setForm({ ...form, enquiryType: e.target.value })}
              className={styles.input}
            >
              <option value="">Select an enquiry path</option>
              {siteConfig.enquiryTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          <div className={styles.field}>
            <label htmlFor="kara-service" className={styles.label}>
              Required Technical Support <span aria-hidden="true">*</span>
            </label>
            <select
              id="kara-service"
              name="serviceArea"
              required
              value={form.serviceArea}
              onChange={(e) => setForm({ ...form, serviceArea: e.target.value })}
              className={styles.input}
            >
              <option value="">Select a support area</option>
              {siteConfig.enquiryServices.map((service) => (
                <option key={service} value={service}>
                  {service}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className={styles.rowTwo}>
          <div className={styles.field}>
            <label htmlFor="kara-deliverables" className={styles.label}>
              Expected Deliverables
            </label>
            <input
              id="kara-deliverables"
              name="deliverables"
              type="text"
              value={form.deliverables}
              onChange={(e) => setForm({ ...form, deliverables: e.target.value })}
              placeholder="Maps, GIS data, analysis, application..."
              className={styles.input}
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="kara-timeline" className={styles.label}>
              Project Timeline
            </label>
            <input
              id="kara-timeline"
              name="timeline"
              type="text"
              value={form.timeline}
              onChange={(e) => setForm({ ...form, timeline: e.target.value })}
              placeholder="Target dates or expected duration"
              className={styles.input}
            />
          </div>
        </div>

        <div className={styles.field}>
          <label htmlFor="kara-brief" className={styles.label}>
            Project Description <span aria-hidden="true">*</span>
          </label>
          <textarea
            id="kara-brief"
            name="brief"
            rows={4}
            required
            value={form.brief}
            onChange={(e) => setForm({ ...form, brief: e.target.value })}
            placeholder="Describe the location, project question, available data, required technical support, and relevant context."
            className={styles.textarea}
          />
        </div>

        {error ? (
          <p className={styles.error} role="alert">
            {error}
          </p>
        ) : null}

        <div className={styles.actions}>
          <Button type="submit" variant="primary" size="lg" disabled={isSubmitting}>
            {deliveryEnabled
              ? isSubmitting
                ? "Sending Enquiry"
                : "Submit Project Enquiry"
              : "Prepare Project Brief"}
          </Button>
        </div>
      </form>

      {preparedBrief ? (
        <div className={styles.summaryBox} role="status" aria-live="polite">
          <div className={styles.summaryHeader}>
            <div className={styles.summaryHeadingGroup}>
              <span className={styles.summaryBadge}>
                {submissionState === "sent"
                  ? "TRANSMITTED"
                  : "PREPARED LOCALLY · NOT SENT"}
              </span>
              <span className={styles.summaryTitle}>PROJECT BRIEF</span>
            </div>
            <button type="button" onClick={handleCopy} className={styles.copyBtn}>
              {copied ? "COPIED" : "COPY BRIEF"}
            </button>
          </div>
          <pre className={styles.summaryPre}>{preparedBrief}</pre>
          {statusMessage ? (
            <p className={styles.summaryNote}>{statusMessage}</p>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
