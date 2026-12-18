"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, ArrowRight, Eye, EyeOff } from "lucide-react"

import heroBg from "@/app/assets/hero-bg.png"
import logo from "@/app/assets/logo.png"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"
import { authClient } from "@/lib/auth-client"

type AuthMode = "sign-in" | "sign-up"

type SignInFormData = {
  email: string
  password: string
  rememberMe: boolean
}

type SignUpFormData = {
  name: string
  email: string
  password: string
  confirmPassword: string
  agreeToTerms: boolean
}

type PasswordFieldProps = {
  id: string
  name: string
  label: string
  placeholder: string
  autoComplete: string
  minLength?: number
}

const inputClassName =
  "h-12 rounded-xl border-white/10 bg-white/[0.04] px-4 text-base text-white transition-colors outline-none placeholder:text-white/35 focus-visible:border-[#5c53fe] focus-visible:ring-[3px] focus-visible:ring-[#5c53fe]/30 md:text-base dark:bg-white/[0.04]"

const checkboxClassName =
  "border-white/20 bg-white/5 data-checked:border-[#5c53fe] data-checked:bg-[#5c53fe] data-checked:text-white dark:bg-white/5"

function PasswordField({
  id,
  name,
  label,
  placeholder,
  autoComplete,
  minLength,
}: PasswordFieldProps) {
  const [visible, setVisible] = React.useState(false)

  return (
    <div className="flex flex-col gap-2">
      <Label
        htmlFor={id}
        className="font-manrope text-sm font-medium text-white/80"
      >
        {label}
      </Label>
      <div className="relative">
        <Input
          id={id}
          name={name}
          type={visible ? "text" : "password"}
          placeholder={placeholder}
          autoComplete={autoComplete}
          minLength={minLength}
          required
          className={cn(inputClassName, "pr-12")}
        />
        <button
          type="button"
          onClick={() => setVisible((current) => !current)}
          aria-label={visible ? "Hide password" : "Show password"}
          aria-pressed={visible}
          className="absolute top-1/2 right-2 flex size-9 -translate-y-1/2 items-center justify-center rounded-lg text-white/45 transition-colors outline-none hover:bg-white/10 hover:text-white focus-visible:ring-2 focus-visible:ring-[#5c53fe]"
        >
          {visible ? (
            <EyeOff aria-hidden="true" className="size-[18px]" />
          ) : (
            <Eye aria-hidden="true" className="size-[18px]" />
          )}
        </button>
      </div>
    </div>
  )
}

function AuthForm({ mode }: { mode: AuthMode }) {
  const isSignIn = mode === "sign-in"
  const [error, setError] = React.useState<string | null>(null)
  const [feedback, setFeedback] = React.useState<string | null>(null)

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)
    setFeedback(null)

    const formData = new FormData(event.currentTarget)

    if (isSignIn) {
      const data: SignInFormData = {
        email: String(formData.get("email") ?? "").trim(),
        password: String(formData.get("password") ?? ""),
        rememberMe: formData.get("rememberMe") === "on",
      }

      // TODO: integrate Better Auth, e.g. await authClient.signIn.email(data)
      console.log("Sign in form data:", data)
      setFeedback("Sign-in details collected. Connect your auth handler to continue.")
      return
    }

    const data: SignUpFormData = {
      name: String(formData.get("name") ?? "").trim(),
      email: String(formData.get("email") ?? "").trim(),
      password: String(formData.get("password") ?? ""),
      confirmPassword: String(formData.get("confirmPassword") ?? ""),
      agreeToTerms: formData.get("terms") === "on",
    }

    if (data.password !== data.confirmPassword) {
      setError("Passwords do not match.")
      return
    }

    if (!data.agreeToTerms) {
      setError("Please accept the Terms of Service and Privacy Policy.")
      return
    }

    // TODO: integrate Better Auth, e.g. await authClient.signUp.email(data)
    console.log("Sign up form data:", {
      name: data.name,
      email: data.email,
      password: data.password,
      agreeToTerms: data.agreeToTerms,
    })
    setFeedback("Account details collected. Connect your auth handler to continue.")
  }

  const toggleTabClass = (active: boolean) =>
    cn(
      "flex h-10 items-center justify-center rounded-lg font-manrope text-sm font-semibold transition-colors outline-none focus-visible:ring-2 focus-visible:ring-[#5c53fe] focus-visible:ring-offset-2 focus-visible:ring-offset-[#111114]",
      active
        ? "bg-[#5c53fe] text-white shadow-[inset_0_3px_10px_rgba(255,255,255,0.2)]"
        : "text-white/55 hover:text-white"
    )

  return (
    <section className="relative isolate flex min-h-svh flex-col overflow-hidden bg-[#010103] text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 select-none"
      >
        <Image
          src={heroBg}
          alt=""
          priority
          width={1440}
          height={1882}
          className="mx-auto h-auto w-[1440px] max-w-none"
        />
      </div>

      <header className="relative z-10 mx-auto flex w-full max-w-[1320px] items-center justify-between px-4 pt-4 sm:px-6 sm:pt-6 lg:px-[60px]">
        <Link
          href="/"
          aria-label="HireLoop home"
          className="shrink-0 rounded-md outline-none focus-visible:ring-2 focus-visible:ring-[#5c53fe] focus-visible:ring-offset-4 focus-visible:ring-offset-[#010103]"
        >
          <Image
            src={logo}
            alt="HireLoop"
            width={154}
            height={44}
            priority
            className="h-9 w-auto sm:h-11"
          />
        </Link>

        <Link
          href="/"
          className="inline-flex h-10 items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3.5 font-manrope text-sm font-medium text-white/80 transition-colors outline-none hover:bg-white/10 hover:text-white focus-visible:ring-2 focus-visible:ring-[#5c53fe] sm:px-4"
        >
          <ArrowLeft aria-hidden="true" className="size-4" />
          Back to home
        </Link>
      </header>

      <main className="relative z-10 flex flex-1 items-center justify-center px-4 py-8 sm:px-6 sm:py-12">
        <div className="w-full max-w-[460px] rounded-2xl border border-white/10 bg-[#111114]/90 p-5 shadow-[0_24px_90px_-24px_rgba(92,83,254,0.45)] backdrop-blur-xl sm:p-8">
          <nav
            aria-label="Authentication"
            className="grid grid-cols-2 gap-1 rounded-xl border border-white/10 bg-white/5 p-1"
          >
            <Link
              href="/sign-in"
              aria-current={isSignIn ? "page" : undefined}
              className={toggleTabClass(isSignIn)}
            >
              Sign In
            </Link>
            <Link
              href="/sign-up"
              aria-current={!isSignIn ? "page" : undefined}
              className={toggleTabClass(!isSignIn)}
            >
              Sign Up
            </Link>
          </nav>

          <div className="mt-7 flex flex-col gap-2">
            <h1 className="font-manrope text-[28px] leading-[1.15] font-bold tracking-[-0.02em] text-white sm:text-[32px]">
              {isSignIn ? "Welcome back" : "Create your account"}
            </h1>
            <p className="font-manrope text-[15px] leading-[1.6] text-white/60">
              {isSignIn
                ? "Sign in to continue your job search on HireLoop."
                : "Join HireLoop to find your next role or hire top talent."}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-7 flex flex-col gap-5">
            {!isSignIn && (
              <div className="flex flex-col gap-2">
                <Label
                  htmlFor="name"
                  className="font-manrope text-sm font-medium text-white/80"
                >
                  Full name
                </Label>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Alex Sterling"
                  autoComplete="name"
                  required
                  className={inputClassName}
                />
              </div>
            )}

            <div className="flex flex-col gap-2">
              <Label
                htmlFor="email"
                className="font-manrope text-sm font-medium text-white/80"
              >
                Email address
              </Label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="you@example.com"
                autoComplete="email"
                required
                className={inputClassName}
              />
            </div>

            <PasswordField
              id="password"
              name="password"
              label="Password"
              placeholder={isSignIn ? "Enter your password" : "At least 8 characters"}
              autoComplete={isSignIn ? "current-password" : "new-password"}
              minLength={isSignIn ? undefined : 8}
            />

            {!isSignIn && (
              <PasswordField
                id="confirmPassword"
                name="confirmPassword"
                label="Confirm password"
                placeholder="Re-enter your password"
                autoComplete="new-password"
                minLength={8}
              />
            )}

            {isSignIn ? (
              <div className="flex items-center gap-2">
                <Checkbox
                  id="rememberMe"
                  name="rememberMe"
                  value="on"
                  className={checkboxClassName}
                />
                <Label
                  htmlFor="rememberMe"
                  className="font-manrope text-sm font-normal text-white/70"
                >
                  Remember me
                </Label>
              </div>
            ) : (
              <div className="flex items-start gap-2.5">
                <Checkbox
                  id="terms"
                  name="terms"
                  value="on"
                  className={cn(checkboxClassName, "mt-0.5")}
                />
                <Label
                  htmlFor="terms"
                  className="font-manrope text-sm leading-[1.5] font-normal text-white/70"
                >
                  I agree to HireLoop&apos;s Terms of Service and Privacy Policy.
                </Label>
              </div>
            )}

            {error && (
              <p
                role="alert"
                className="rounded-xl border border-red-400/20 bg-red-400/10 px-4 py-3 font-manrope text-sm text-red-300"
              >
                {error}
              </p>
            )}

            {feedback && (
              <p
                role="status"
                className="rounded-xl border border-emerald-400/20 bg-emerald-400/10 px-4 py-3 font-manrope text-sm text-emerald-300"
              >
                {feedback}
              </p>
            )}

            <Button
              type="submit"
              className="h-12 w-full rounded-xl border border-[#090a15]/10 bg-[#5c53fe] px-4 font-instrument text-base font-medium text-white shadow-[inset_0_3px_10px_rgba(255,255,255,0.2)] hover:bg-[#5c53fe]/90 focus-visible:ring-[#5c53fe]/40"
            >
              {isSignIn ? "Sign In" : "Create Account"}
              <ArrowRight aria-hidden="true" className="size-4" />
            </Button>
          </form>

          <p className="mt-6 text-center font-manrope text-sm text-white/60">
            {isSignIn ? (
              <>
                Don&apos;t have an account?{" "}
                <Link
                  href="/sign-up"
                  className="font-semibold text-[#9a95ff] underline-offset-4 transition-colors outline-none hover:text-white hover:underline focus-visible:ring-2 focus-visible:ring-[#5c53fe]"
                >
                  Sign Up
                </Link>
              </>
            ) : (
              <>
                Already have an account?{" "}
                <Link
                  href="/sign-in"
                  className="font-semibold text-[#9a95ff] underline-offset-4 transition-colors outline-none hover:text-white hover:underline focus-visible:ring-2 focus-visible:ring-[#5c53fe]"
                >
                  Sign In
                </Link>
              </>
            )}
          </p>
        </div>
      </main>
    </section>
  )
}

export { AuthForm }
