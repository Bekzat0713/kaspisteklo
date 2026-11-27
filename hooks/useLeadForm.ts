"use client";

import { useEffect, useState, type FormEvent } from "react";
import { emptyLead, submitLead, validateLead, type LeadErrors, type LeadValues } from "@/lib/leads";
import { useLeadStore } from "@/store/leadStore";

export type FormStatus = "idle" | "submitting" | "success" | "not-configured" | "network" | "server";
type Status = FormStatus;

/** State, validation and submission for the contact form. */
export function useLeadForm() {
  const presetProduct = useLeadStore((s) => s.productType);
  const [values, setValues] = useState<LeadValues>({ ...emptyLead, productType: presetProduct });
  const [errors, setErrors] = useState<LeadErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof LeadValues, boolean>>>({});
  const [status, setStatus] = useState<Status>("idle");

  // A catalog card can preselect the product type at any time.
  useEffect(() => {
    if (!presetProduct) return;
    setValues((v) => ({ ...v, productType: presetProduct }));
    setErrors((e) => ({ ...e, productType: undefined }));
  }, [presetProduct]);

  // The configurator can pre-fill product, comment and city in one go.
  const draft = useLeadStore((s) => s.draft);
  useEffect(() => {
    if (!draft) return;
    setValues((v) => ({
      ...v,
      productType: draft.productType ?? v.productType,
      comment: draft.comment ?? v.comment,
      city: draft.city ?? v.city,
    }));
    setErrors((e) => ({ ...e, productType: undefined, city: undefined }));
  }, [draft]);

  const setField = <K extends keyof LeadValues>(field: K, value: LeadValues[K]) => {
    const next = { ...values, [field]: value };
    setValues(next);
    if (status !== "idle" && status !== "submitting") setStatus("idle");
    // Re-validate live only after the field has been visited, to avoid nagging.
    if (touched[field]) setErrors((e) => ({ ...e, [field]: validateLead(next)[field] }));
  };

  const blurField = (field: keyof LeadValues) => {
    setTouched((t) => ({ ...t, [field]: true }));
    setErrors((e) => ({ ...e, [field]: validateLead(values)[field] }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const found = validateLead(values);
    setErrors(found);
    setTouched({ name: true, phone: true, city: true, productType: true, comment: true });

    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) {
      event.currentTarget.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }
    if (values.website) return; // Honeypot tripped — silently ignore.

    setStatus("submitting");
    const result = await submitLead(values);
    if (result.ok) {
      setStatus("success");
      setValues(emptyLead);
      setTouched({});
    } else {
      setStatus(result.reason);
    }
  };

  return { values, errors, status, setField, blurField, handleSubmit };
}
