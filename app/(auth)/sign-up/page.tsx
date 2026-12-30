// components/auth/SignUpFormClient.tsx
"use client"

import AuthForm from "@/components/AuthForm"
import { signUpSchema } from "@/lib/validations"

export default function SignUpFormClient() {
  const handleSignUp = async (data: {
    fullName: string
    email: string
    universityId: number
    universityCard: string
    password: string
  }) => {
    // Call your route handler / API here
    return { success: true }
  }

  return (
    <AuthForm
      type="SIGN_UP"
      schema={signUpSchema}
      defaultValues={{
        fullName: "",
        email: "",
        universityId: 0,
        universityCard: "",
        password: "",
      }}
      onSubmit={handleSignUp}
    />
  )
}
