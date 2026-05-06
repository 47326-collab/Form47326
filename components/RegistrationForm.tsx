"use client";

import React, { useState, useCallback } from "react";
import { FormField } from "@/components/ui/FormField";
import { TextInput, Textarea, SelectInput } from "@/components/ui/TextInput";
import { CheckboxCard } from "@/components/ui/CheckboxCard";
import { PaymentBox } from "@/components/ui/PaymentBox";
import { UploadArea } from "@/components/ui/UploadArea";
import { SectionDivider } from "@/components/ui/Divider";
import { SuccessOverlay } from "@/components/ui/SuccessOverlay";
import { SpinnerIcon } from "@/components/ui/Icons";
import { validators, toBase64 } from "@/lib/validation";
import type { FormData, PaymentInfo } from "@/types";

const EDUCATION_OPTIONS = [
  { value: "High School", label: "High School" },
  { value: "Bachelor's", label: "Bachelor's" },
  { value: "Master's", label: "Master's" },
  { value: "PhD", label: "PhD" },
  { value: "Other", label: "Other" },
];

const PAYMENT_INFO: PaymentInfo[] = [
  { label: "Amount", value: "PKR 990" },
  { label: "Name", value: "NAZIA QADIR" },
  { label: "Bank", value: "Allied Bank" },
  {
    label: "IBAN",
    value: "PK84ABPA0010155226210018",
    copyable: true,
    copyId: "iban-val",
  },
  {
    label: "Account",
    value: "0010155226210018",
    copyable: true,
    copyId: "acc-val",
  },
];

const CHECKBOX_OPTIONS = [
  {
    id: "cb1",
    name: "interest_admission" as const,
    value: "Admission in China",
    title: "Admission in China",
    description: "University admissions & study abroad.",
  },
  {
    id: "cb2",
    name: "interest_sourcing" as const,
    value: "Sourcing & Logistics China to Pakistan",
    title: "Sourcing & Logistics",
    description: "Trade sourcing from China to Pakistan.",
  },
];

type TouchedFields = Partial<Record<keyof FormData, boolean>>;

const initialFormData: FormData = {
  email: "",
  fullName: "",
  education: "",
  profession: "",
  purpose: "",
  interest_admission: false,
  interest_sourcing: false,
  screenshot: null,
};

export const RegistrationForm: React.FC = () => {
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [touched, setTouched] = useState<TouchedFields>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const getFieldState = (field: keyof FormData) => {
    if (!touched[field]) return { isValid: false, hasError: false };
    let valid = false;
    if (field === "screenshot") {
      valid = validators.screenshot(formData.screenshot);
    } else if (
      field === "interest_admission" ||
      field === "interest_sourcing"
    ) {
      valid = true;
    } else {
      const val = formData[field] as string;
      valid = validators[field]?.(val) ?? true;
    }
    return { isValid: valid, hasError: !valid };
  };

  const handleChange = useCallback(
    <K extends keyof FormData>(field: K, value: FormData[K]) => {
      setFormData((prev) => ({ ...prev, [field]: value }));
    },
    [],
  );

  const handleBlur = useCallback((field: keyof FormData) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  }, []);

  const handleFileSelect = useCallback((file: File) => {
    setFormData((prev) => ({ ...prev, screenshot: file }));
    setTouched((prev) => ({ ...prev, screenshot: true }));
  }, []);

  const validateAll = (): boolean => {
    const allFields: (keyof FormData)[] = [
      "email",
      "fullName",
      "education",
      "profession",
      "purpose",
      "screenshot",
    ];
    const allTouched = allFields.reduce(
      (acc, f) => ({ ...acc, [f]: true }),
      {},
    );
    setTouched(allTouched);

    return (
      validators.email(formData.email) &&
      validators.fullName(formData.fullName) &&
      validators.education(formData.education) &&
      validators.profession(formData.profession) &&
      validators.purpose(formData.purpose) &&
      validators.screenshot(formData.screenshot)
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateAll()) return;

    setIsSubmitting(true);
    try {
      const fileBase64 = await toBase64(formData.screenshot!);
      const payload = {
        email: formData.email,
        fullName: formData.fullName,
        education: formData.education,
        profession: formData.profession,
        purpose: formData.purpose,
        interest_admission: formData.interest_admission,
        interest_sourcing: formData.interest_sourcing,
        fileName: formData.screenshot!.name,
        fileType: formData.screenshot!.type,
        fileData: fileBase64,
      };

      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        alert("Submission failed: " + (err?.error || res.statusText));
      } else {
        setIsSuccess(true);
      }
    } catch (e) {
      console.error(e);
      alert("Network error — please check your connection and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const emailState = getFieldState("email");
  const nameState = getFieldState("fullName");
  const eduState = getFieldState("education");
  const profState = getFieldState("profession");
  const purposeState = getFieldState("purpose");
  const screenshotState = getFieldState("screenshot");

  if (isSuccess) return <SuccessOverlay />;

  return (
    <>
      {/* Header */}
      <div className="mb-9">
        <div className="text-[11px] font-semibold tracking-[0.15em] uppercase text-[#0d5c63] mb-2.5">
          Registration Form
        </div>
        <h2 className="font-['Playfair_Display'] text-[clamp(22px,2.4vw,30px)] font-semibold text-[#111827] leading-[1.22]">
          Complete Your Registration
        </h2>
      </div>

      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
        {/* Email */}
        <FormField
          id="email"
          label="Email Address"
          required
          isValid={emailState.isValid}
          hasError={emailState.hasError}
          errorMessage="Please enter a valid email address."
        >
          <TextInput
            id="email"
            type="email"
            name="email"
            placeholder="ahmed@example.com"
            autoComplete="email"
            value={formData.email}
            onChange={(e) => handleChange("email", e.target.value)}
            onBlur={() => handleBlur("email")}
            isValid={emailState.isValid}
            hasError={emailState.hasError}
          />
        </FormField>

        {/* Name + Education row */}
        <div className="grid grid-cols-2 gap-4 max-[500px]:grid-cols-1">
          <FormField
            id="fullName"
            label="Full Name"
            required
            isValid={nameState.isValid}
            hasError={nameState.hasError}
            errorMessage="Enter your full name."
          >
            <TextInput
              id="fullName"
              type="text"
              name="fullName"
              placeholder="Ahmed Khan"
              autoComplete="name"
              value={formData.fullName}
              onChange={(e) => handleChange("fullName", e.target.value)}
              onBlur={() => handleBlur("fullName")}
              isValid={nameState.isValid}
              hasError={nameState.hasError}
            />
          </FormField>

          <FormField
            id="education"
            label="Education"
            required
            isValid={eduState.isValid}
            hasError={eduState.hasError}
            errorMessage="Please select a level."
          >
            <SelectInput
              id="education"
              name="education"
              placeholder="Select level"
              options={EDUCATION_OPTIONS}
              value={formData.education}
              onChange={(e) => {
                handleChange("education", e.target.value);
                handleBlur("education");
              }}
              isValid={eduState.isValid}
              hasError={eduState.hasError}
            />
          </FormField>
        </div>

        {/* Profession */}
        <FormField
          id="profession"
          label="Profession"
          required
          isValid={profState.isValid}
          hasError={profState.hasError}
          errorMessage="Please enter your profession."
        >
          <TextInput
            id="profession"
            type="text"
            name="profession"
            placeholder="e.g. Business Owner, Engineer, Student"
            value={formData.profession}
            onChange={(e) => handleChange("profession", e.target.value)}
            onBlur={() => handleBlur("profession")}
            isValid={profState.isValid}
            hasError={profState.hasError}
          />
        </FormField>

        {/* Purpose */}
        <FormField
          id="purpose"
          label="Purpose of Joining"
          required
          isValid={purposeState.isValid}
          hasError={purposeState.hasError}
          errorMessage="Please describe your purpose (min. 10 characters)."
        >
          <Textarea
            id="purpose"
            name="purpose"
            placeholder="Briefly describe why you'd like to attend this meeting…"
            value={formData.purpose}
            onChange={(e) => handleChange("purpose", e.target.value)}
            onBlur={() => handleBlur("purpose")}
            isValid={purposeState.isValid}
            hasError={purposeState.hasError}
          />
        </FormField>

        {/* Interests */}
        <SectionDivider text="Areas of Interest" />
        <div className="grid grid-cols-2 gap-3 max-[500px]:grid-cols-1 -mt-3">
          {CHECKBOX_OPTIONS.map((opt) => (
            <CheckboxCard
              key={opt.id}
              id={opt.id}
              name={opt.name}
              value={opt.value}
              title={opt.title}
              description={opt.description}
              checked={formData[opt.name] as boolean}
              onChange={(checked) => handleChange(opt.name, checked)}
            />
          ))}
        </div>

        {/* Payment */}
        <SectionDivider text="Payment Details" />
        <div className="-mt-3">
          <PaymentBox payments={PAYMENT_INFO} />
        </div>

        {/* Screenshot Upload */}
        <FormField
          id="screenshot"
          label="Payment Screenshot"
          required
          isValid={screenshotState.isValid}
          hasError={screenshotState.hasError}
          errorMessage="Please upload your payment screenshot."
        >
          <UploadArea
            onFileSelect={handleFileSelect}
            hasError={screenshotState.hasError}
            selectedFile={formData.screenshot}
          />
        </FormField>

        {/* Submit */}
        <button
          type="submit"
          disabled={isSubmitting}
          className={`
            w-full min-h-[52px] px-6 py-4 mt-1
            bg-[#0f1e3c] text-white rounded-lg
            font-['Outfit'] text-[15px] font-semibold tracking-[0.045em]
            flex items-center justify-center gap-2.5
            border-none cursor-pointer relative overflow-hidden
            transition-all duration-200
            hover:shadow-[0_6px_28px_rgba(15,30,60,0.30)]
            active:scale-[0.984]
            disabled:opacity-75 disabled:cursor-not-allowed
            group
          `}
        >
          <span
            className={`relative z-10 flex items-center gap-2 transition-all duration-200 ${isSubmitting ? "opacity-0" : "opacity-100"}`}
          >
            Register Now
            <span className="inline-block w-[5px] h-[5px] rounded-full bg-[#c8a84e] align-middle" />
          </span>
          {isSubmitting && (
            <SpinnerIcon className="w-[18px] h-[18px] absolute" />
          )}
          {/* Hover overlay */}
          <span className="absolute inset-0 bg-gradient-to-br from-[#243d76] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
        </button>
      </form>
    </>
  );
};
