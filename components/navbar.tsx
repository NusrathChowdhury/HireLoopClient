"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"

import logo from "@/app/assets/logo.png"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { cn } from "@/lib/utils"

const navLinks = [
  { label: "Browse Jobs", href: "/jobs" },
  { label: "Company", href: "/companies" },
  { label: "Pricing", href: "/pricing" },
]

const navLinkBase =
  "rounded-md font-sans text-base leading-[1.8] tracking-[-0.2px] text-white transition-colors outline-none hover:text-white/70 focus-visible:ring-2 focus-visible:ring-[#5c53fe] focus-visible:ring-offset-2 focus-visible:ring-offset-[#222222]"

const signInButton =
  "h-[58px] rounded-xl px-6 font-manrope text-[18px] leading-[1.45] font-semibold text-[#5c53fe] shadow-[inset_0_3px_10px_rgba(255,255,255,0.2)] hover:bg-white/5 hover:text-[#7b74ff]"

const getStartedButton =
  "h-[52px] rounded-xl border border-[#090a15]/10 bg-[#5c53fe] px-6 font-instrument text-[18px] leading-[1.45] font-medium text-white shadow-[inset_0_3px_10px_rgba(255,255,255,0.2)] hover:bg-[#5c53fe]/90"

function Navbar() {
  const pathname = usePathname()
  const [open, setOpen] = React.useState(false)

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`)

  return (
    <header className="w-full px-4 pt-4 sm:px-6 lg:px-[60px] lg:pt-6">
      <nav
        aria-label="Primary"
        className="mx-auto flex h-[68px] w-full max-w-[1320px] items-center justify-between rounded-2xl bg-[#222222] pr-2 pl-4 sm:h-[74px] sm:pl-6 lg:pr-0"
      >
        <Link
          href="/"
          aria-label="HireLoop home"
          className="shrink-0 rounded-md outline-none focus-visible:ring-2 focus-visible:ring-[#5c53fe] focus-visible:ring-offset-4 focus-visible:ring-offset-[#222222]"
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

        {/* Desktop navigation */}
        <div className="hidden h-full items-center gap-6 pr-2 lg:flex">
          <div className="flex items-center gap-10">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={cn(navLinkBase, isActive(link.href) && "font-bold")}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <span aria-hidden="true" className="h-6 w-px bg-[#a8a8a8]/40" />

          <div className="flex items-center gap-4">
            <Button
              render={<Link href="/sign-in" />}
              nativeButton={false}
              variant="ghost"
              className={signInButton}
            >
              Sign In
            </Button>
            <Button
              render={<Link href="/sign-up" />}
              nativeButton={false}
              className={getStartedButton}
            >
              Get Started
            </Button>
          </div>
        </div>

        {/* Mobile menu trigger */}
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger
            render={
              <Button
                variant="ghost"
                size="icon"
                aria-label="Open navigation menu"
                className="size-11 rounded-xl text-white shadow-[inset_0_3px_10px_rgba(255,255,255,0.2)] hover:bg-white/10 hover:text-white focus-visible:ring-[#5c53fe]/50 lg:hidden"
              />
            }
          >
            <Menu className="size-5" />
          </SheetTrigger>

          <SheetContent
            side="right"
            showCloseButton={false}
            className="w-[min(88vw,360px)] gap-0 border-l border-white/10 bg-[#1a1a1f] p-0 text-white data-[side=right]:sm:max-w-[360px]"
          >
            <SheetHeader className="flex-row items-center justify-between border-b border-white/10 px-5 py-4">
              <SheetTitle className="sr-only">Navigation menu</SheetTitle>
              <Link
                href="/"
                aria-label="HireLoop home"
                onClick={() => setOpen(false)}
                className="rounded-md outline-none focus-visible:ring-2 focus-visible:ring-[#5c53fe]"
              >
                <Image
                  src={logo}
                  alt="HireLoop"
                  width={154}
                  height={44}
                  className="h-9 w-auto"
                />
              </Link>
              <SheetClose
                render={
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label="Close navigation menu"
                    className="size-10 rounded-xl text-white/70 hover:bg-white/10 hover:text-white"
                  />
                }
              >
                <X className="size-5" />
              </SheetClose>
            </SheetHeader>

            <nav aria-label="Mobile" className="flex flex-col gap-1 px-4 py-5">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={cn(
                    "rounded-xl px-4 py-3 text-base tracking-[-0.2px] text-white transition-colors outline-none hover:bg-white/5 focus-visible:ring-2 focus-visible:ring-[#5c53fe]",
                    isActive(link.href) && "bg-white/5 font-bold"
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div aria-hidden="true" className="mx-5 h-px bg-white/10" />

            <SheetFooter className="gap-3 px-5 pt-5 pb-6">
              <Button
                render={<Link href="/sign-in" />}
                nativeButton={false}
                variant="ghost"
                onClick={() => setOpen(false)}
                className={cn(signInButton, "h-[52px] w-full")}
              >
                Sign In
              </Button>
              <Button
                render={<Link href="/sign-up" />}
                nativeButton={false}
                onClick={() => setOpen(false)}
                className={cn(getStartedButton, "w-full")}
              >
                Get Started
              </Button>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      </nav>
    </header>
  )
}

export { Navbar }
