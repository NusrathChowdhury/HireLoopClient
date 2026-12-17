import Image from "next/image"
import Link from "next/link"
import {
  Briefcase,
  ChartNoAxesColumnIncreasing,
  MapPin,
  Search,
  Star,
  UserRoundSearch,
} from "lucide-react"

import heroBg from "@/app/assets/hero-bg.png"
import { Navbar } from "@/components/navbar"

const trendingPositions = [
  "Product Designer",
  "AI Engineering",
  "Dev-ops Engineer",
]

const stats = [
  { value: "50K", label: "Active Jobs", icon: Briefcase },
  { value: "12K", label: "Companies", icon: ChartNoAxesColumnIncreasing },
  { value: "2M", label: "Job Seekers", icon: UserRoundSearch },
  { value: "97%", label: "Satisfaction Rate", icon: Star },
]

function BadgeIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient
          id="hero-badge-gold"
          x1="12"
          y1="4"
          x2="12"
          y2="21"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#fee45a" />
          <stop offset="1" stopColor="#fea613" />
        </linearGradient>
        <linearGradient
          id="hero-badge-ice"
          x1="17"
          y1="2"
          x2="21"
          y2="7"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#e6eeff" />
          <stop offset="1" stopColor="#bac8fa" />
        </linearGradient>
      </defs>
      <path
        d="M8.5 8V6.4A2.4 2.4 0 0 1 10.9 4h2.2a2.4 2.4 0 0 1 2.4 2.4V8"
        stroke="url(#hero-badge-gold)"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <rect
        x="3.5"
        y="7.75"
        width="17"
        height="13"
        rx="3.25"
        fill="url(#hero-badge-gold)"
      />
      <path
        d="M3.5 12.25h17"
        stroke="#883f2e"
        strokeOpacity="0.35"
        strokeWidth="1"
      />
      <circle cx="12" cy="14.25" r="2.25" fill="url(#hero-badge-ice)" />
      <path
        d="m19.6 1.6.55 1.55L21.7 3.7l-1.55.55-.55 1.55-.55-1.55L17.5 3.7l1.55-.55.55-1.55Z"
        fill="url(#hero-badge-ice)"
      />
    </svg>
  )
}

function Hero() {
  return (
    <section className="relative isolate min-h-svh overflow-hidden bg-[#010103] text-white">
      {/* Hero backdrop: purple glow, stars and the globe rising behind the stats */}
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

      <Navbar />

      <div className="relative z-10 mx-auto flex w-full max-w-[1320px] flex-col items-center px-4 pt-14 sm:px-6 sm:pt-20 lg:px-[60px] lg:pt-[176px]">
        <div className="flex flex-col items-center gap-6 sm:gap-8">
          <div className="flex max-w-full items-center justify-center">
            <span
              aria-hidden="true"
              className="hidden h-px w-16 bg-linear-to-r from-[#010123] to-[#a8a8a8]/70 sm:block"
            />
            <div className="flex h-11 items-center justify-center gap-2 rounded-[24px] border border-white/10 bg-linear-to-br from-[#474747] to-[#010102] px-4 shadow-[inset_0_0_6px_6px_rgba(0,0,0,0.1)] sm:h-12 sm:gap-4 sm:px-6">
              <BadgeIcon className="size-5 shrink-0 sm:size-6" />
              <span className="font-space-mono text-[13px] leading-[1.2] whitespace-nowrap text-white sm:text-base lg:text-xl">
                50,000+ new jobs this month
              </span>
            </div>
            <span
              aria-hidden="true"
              className="hidden h-px w-16 bg-linear-to-l from-[#010123] to-[#a8a8a8]/70 sm:block"
            />
          </div>

          <div className="flex flex-col items-center gap-3 sm:gap-4">
            <h1 className="text-balance text-center font-manrope text-[32px] leading-[1.15] font-bold tracking-[-0.02em] text-white sm:text-5xl lg:text-[56px]">
              Find Your Dream Job Today
            </h1>
            <p className="max-w-[784px] text-balance text-center font-manrope text-base leading-[1.6] text-white/70 sm:text-lg lg:text-[20px]">
              HireLoop connects top talent with world-class companies. Browse
              thousands of curated opportunities and land your next role —
              faster.
            </p>
          </div>
        </div>

        <div className="mt-10 w-full max-w-[784px] sm:mt-12">
          <form
            action="/jobs"
            method="get"
            role="search"
            className="flex w-full flex-col gap-2 rounded-2xl border border-white/20 bg-[#101010] p-2 sm:h-16 sm:flex-row sm:items-center sm:gap-0"
          >
            <label className="flex h-12 min-w-0 items-center gap-2 rounded-xl px-3 sm:h-full sm:flex-1 sm:px-0 sm:pl-4">
              <Search
                aria-hidden="true"
                className="size-6 shrink-0 text-white"
                strokeWidth={1.5}
              />
              <input
                type="text"
                name="search"
                placeholder="Job title, skill or company"
                aria-label="Job title, skill or company"
                className="h-full w-full min-w-0 bg-transparent font-sans text-base leading-[1.7] text-white outline-none placeholder:text-white/80"
              />
            </label>

            <span
              aria-hidden="true"
              className="mx-2 hidden h-[23px] w-px shrink-0 bg-white/20 sm:mx-4 sm:block"
            />

            <label className="flex h-12 min-w-0 items-center gap-2 rounded-xl px-3 sm:h-full sm:flex-1 sm:px-0 sm:pl-3">
              <MapPin
                aria-hidden="true"
                className="size-6 shrink-0 text-white"
                strokeWidth={1.5}
              />
              <input
                type="text"
                name="location"
                placeholder="Location or Remote"
                aria-label="Location or Remote"
                className="h-full w-full min-w-0 bg-transparent font-sans text-base leading-[1.7] text-white outline-none placeholder:text-white/80"
              />
            </label>

            <button
              type="submit"
              aria-label="Search jobs"
              className="flex h-12 w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-[#5c53fe] font-instrument text-base font-medium text-white shadow-[inset_0_3px_10px_rgba(255,255,255,0.2)] transition-colors outline-none hover:bg-[#5c53fe]/90 focus-visible:ring-2 focus-visible:ring-[#5c53fe] focus-visible:ring-offset-2 focus-visible:ring-offset-[#101010] sm:w-12"
            >
              <Search
                aria-hidden="true"
                className="size-6"
                strokeWidth={1.5}
              />
              <span className="sm:sr-only">Search</span>
            </button>
          </form>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-3">
            <span className="font-manrope text-sm leading-[1.3] text-white/70 sm:text-base">
              Trending Position
            </span>
            <ul className="flex flex-wrap items-center justify-center gap-2">
              {trendingPositions.map((position) => (
                <li key={position}>
                  <Link
                    href={`/jobs?search=${encodeURIComponent(position)}`}
                    className="inline-flex h-[33px] items-center rounded-[24px] border border-white/10 bg-[#1a1a1b] px-3 font-manrope text-sm leading-[1.5] text-white transition-colors outline-none hover:border-white/25 hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-[#5c53fe]"
                  >
                    {position}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="relative z-10 mx-auto mt-20 w-full max-w-[1320px] px-4 pb-16 sm:mt-32 sm:px-6 sm:pb-20 lg:mt-[360px] lg:px-[60px] lg:pb-[72px]">
        <h2 className="mx-auto max-w-[600px] text-balance text-center font-instrument text-2xl leading-[1.3] font-medium tracking-[-1px] text-white/70 sm:text-3xl lg:text-[40px]">
          Assisting over 15,000 job seekers find their dream positions.
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4 lg:gap-6">
          {stats.map(({ value, label, icon: Icon }) => (
            <div
              key={label}
              className="flex min-h-[200px] flex-col justify-between gap-10 rounded-2xl border border-white/10 bg-linear-to-br from-[#010102] to-[#313131] p-6 lg:min-h-[254px] lg:gap-[72px]"
            >
              <Icon
                aria-hidden="true"
                className="size-6 shrink-0 text-white"
                strokeWidth={1.75}
              />
              <div className="flex flex-col gap-4">
                <p className="font-plus-jakarta text-[44px] leading-[1.15] font-semibold tracking-[-0.02em] text-white lg:text-[56px]">
                  {value}
                </p>
                <p className="font-inter-tight text-lg leading-[1.65] text-white">
                  {label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export { Hero }
