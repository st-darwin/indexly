"use client"

import * as React from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import {
  Controller,
  DefaultValues,
  FieldValues,
  FormProvider,
  Path,
  SubmitHandler,
  useForm,
  UseFormReturn,
} from "react-hook-form"
import { ZodType } from "zod"
import { Button } from "@/components/ui/button"
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import Link from "next/link"
import ImageUpload from "@/components/ImageUpload"

interface Props<T extends FieldValues> {
  schema: ZodType<T>
  defaultValues: T
  onSubmit: (data: T) => Promise<{ success: boolean; error?: string }>
  type: "SIGN_IN" | "SIGN_UP"
}

const FIELD_LABELS: Record<string, string> = {
  fullName: "Full Name",
  email: "Email Address",
  universityId: "University ID",
  universityCard: "University ID Card",
  password: "Password",
}

const FIELD_PLACEHOLDERS: Record<string, string> = {
  fullName: "Enter your full name",
  email: "you@university.edu",
  universityId: "e.g. 24010301035",
  password: "••••••••",
}

const FIELD_TYPES: Record<string, React.HTMLInputTypeAttribute> = {
  email: "email",
  password: "password",
  universityId: "number",
}

const UniversityCardSvg = () => (
  <svg
    viewBox="0 0 360 132"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="h-28 w-full"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="cardSurface" x1="0" y1="0" x2="360" y2="132" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#1b2032" />
        <stop offset="100%" stopColor="#10131e" />
      </linearGradient>
      <linearGradient id="cardAccent" x1="24" y1="20" x2="140" y2="112" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#d6e0ff" stopOpacity="0.9" />
        <stop offset="100%" stopColor="#60a5fa" stopOpacity="0.55" />
      </linearGradient>
    </defs>

    <rect
      x="1"
      y="1"
      width="358"
      height="130"
      rx="14"
      fill="url(#cardSurface)"
      stroke="rgba(214, 224, 255, 0.16)"
      strokeDasharray="6 6"
    />

    <circle cx="304" cy="24" r="46" stroke="rgba(214, 224, 255, 0.06)" />
    <circle cx="304" cy="24" r="28" stroke="rgba(214, 224, 255, 0.08)" />

    <rect
      x="28"
      y="30"
      width="68"
      height="72"
      rx="10"
      fill="rgba(13, 15, 23, 0.72)"
      stroke="rgba(214, 224, 255, 0.22)"
    />
    <circle cx="62" cy="56" r="12" stroke="url(#cardAccent)" strokeWidth="1.75" />
    <path
      d="M42 86C45.5 76.5 53 72 62 72C71 72 78.5 76.5 82 86"
      stroke="url(#cardAccent)"
      strokeWidth="1.75"
      strokeLinecap="round"
    />

    <rect x="116" y="36" width="108" height="8" rx="4" fill="rgba(244, 246, 248, 0.72)" />
    <rect x="116" y="54" width="156" height="6" rx="3" fill="rgba(141, 150, 176, 0.45)" />
    <rect x="116" y="68" width="118" height="6" rx="3" fill="rgba(141, 150, 176, 0.32)" />

    <rect
      x="116"
      y="86"
      width="92"
      height="18"
      rx="9"
      fill="rgba(37, 99, 235, 0.16)"
      stroke="rgba(214, 224, 255, 0.2)"
    />
    <circle cx="129" cy="95" r="3" fill="#d6e0ff" />
    <rect x="139" y="92" width="56" height="6" rx="3" fill="rgba(214, 224, 255, 0.75)" />
  </svg>
)

const AuthForm = <T extends FieldValues>({
  type,
  schema,
  defaultValues,
  onSubmit,
}: Props<T>) => {
  const [submitError, setSubmitError] = React.useState<string | null>(null)

  const form: UseFormReturn<T> = useForm({
    resolver: zodResolver(schema),
    defaultValues: defaultValues as DefaultValues<T>,
  })

  const fieldNames = Object.keys(
    defaultValues as Record<string, unknown>
  ) as Path<T>[]

  const handleSubmit: SubmitHandler<T> = async (data) => {
    setSubmitError(null)
    const result = await onSubmit(data)

    if (!result.success) {
      setSubmitError(result.error ?? "Something went wrong. Please try again.")
    }
  }

  const isSignIn = type === "SIGN_IN"

  return (
    <div className="w-full space-y-6">
      <div className="space-y-1.5">
        <h1 className="text-2xl font-semibold tracking-tight text-light-300">
          {isSignIn ? "Welcome back" : "Create your Indexly account"}
        </h1>
        <p className="text-sm leading-relaxed text-light-700">
          {isSignIn
            ? "Sign in with your credentials to access your library."
            : "Enter your details and verify your student ID to get started."}
        </p>
      </div>

      <FormProvider {...form}>
        <form
          onSubmit={form.handleSubmit(handleSubmit)}
          className="space-y-5"
          noValidate
        >
          <FieldGroup className="space-y-4">
            {fieldNames.map((name) => {
              const key = String(name)
              const label = FIELD_LABELS[key] ?? key
              const inputType = FIELD_TYPES[key] ?? "text"
              const placeholder = FIELD_PLACEHOLDERS[key] ?? ""

              return (
                <Controller
                  key={key}
                  name={name}
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field
                      data-invalid={fieldState.invalid}
                      className="space-y-1.5"
                    >
                      <FieldLabel
                        htmlFor={key}
                        className="text-xs font-medium tracking-wide text-light-100/85"
                      >
                        {label}
                      </FieldLabel>

                      {key === "universityCard" ? (
                        <ImageUpload
                          value={field.value}
                          onFileChange={(url) => field.onChange(url)}
                        />
                      ) : (
                        <Input
                          {...field}
                          required
                          id={key}
                          type={inputType}
                          placeholder={placeholder}
                          value={field.value ?? ""}
                          aria-invalid={fieldState.invalid}
                          className="form-input h-11 min-h-11 px-3.5 aria-[invalid=true]:border-red-400/50 aria-[invalid=true]:focus-visible:ring-red-400/15"
                        />
                      )}


                      {fieldState.invalid && (
                        <FieldError
                          errors={[fieldState.error]}
                          className="text-xs font-normal text-red-300/90"
                        />
                      )}
                    </Field>
                  )}
                />
              )
            })}
          </FieldGroup>

          {submitError && (
            <div
              role="alert"
              className="rounded-xl border border-red-400/25 bg-red-950/40 px-4 py-3 text-sm text-red-200"
            >
              {submitError}
            </div>
          )}

          <Button
            type="submit"
            disabled={form.formState.isSubmitting}
            className="form-btn h-11 min-h-11 active:scale-[0.99] disabled:opacity-50"
          >
            {form.formState.isSubmitting
              ? "Please wait..."
              : isSignIn
                ? "Sign In"
                : "Create Account"}
          </Button>
        </form>
      </FormProvider>

      <p className="mt-1 text-center text-sm text-light-700">
        {isSignIn ? "New to Indexly? " : "Already have an account? "}
        <Link
          href={isSignIn ? "/sign-up" : "/sign-in"}
          className="font-medium text-light-100 underline-offset-4 transition-colors hover:text-white hover:underline"
        >
          {isSignIn ? "Create an account" : "Log in"}
        </Link>
      </p>
    </div>
  )
}

export default AuthForm
