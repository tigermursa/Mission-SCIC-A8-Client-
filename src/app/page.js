"use client";

import React, { useState } from "react";
import {
  Users,
  Search,
  BookOpen,
  MessageSquare,
  CalendarCheck,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  Menu,
  X,
  Star,
  GraduationCap,
  CheckCircle2,
  Globe, // ← Facebook er bodole
  Share2, // ← Github er bodole
  MessageCircle, // ← Linkedin er bodole
  Mail,
  TrendingUp,
  Clock,
} from "lucide-react";
import AllGroups from "./components/AllGroups";

/* ----------------------------- DATA ----------------------------- */

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "Features", href: "#features" },
  { name: "Groups", href: "#groups" },
  { name: "How it works", href: "#how" },
];

const stats = [
  { label: "Active Students", value: "12,500+" },
  { label: "Study Groups", value: "850+" },
  { label: "Subjects", value: "40+" },
  { label: "Avg. Rating", value: "4.9/5" },
];

const features = [
  {
    icon: Users,
    title: "Join Any Group",
    desc: "Tometo interest, subject ba university onujayi study group khuje join koro — kono cost chara.",
    color: "from-indigo-500 to-blue-600",
  },
  {
    icon: MessageSquare,
    title: "Real-time Discussion",
    desc: "Group members der shathe live chat, doubt clearing ar note sharing koro ek jaygay.",
    color: "from-violet-500 to-purple-600",
  },
  {
    icon: CalendarCheck,
    title: "Scheduled Sessions",
    desc: "Group study sessions, quiz ar exam preparation er schedule set koro easily.",
    color: "from-emerald-500 to-teal-600",
  },
  {
    icon: BookOpen,
    title: "Shared Resources",
    desc: "Notes, PDF, previous year question — shob resource group e share koro.",
    color: "from-orange-500 to-amber-600",
  },
  {
    icon: ShieldCheck,
    title: "Safe & Moderated",
    desc: "Verified moderators ra group ke spam-free ar friendly rakhe.",
    color: "from-rose-500 to-pink-600",
  },
  {
    icon: TrendingUp,
    title: "Track Progress",
    desc: "Nijer study streak, completed sessions ar performance dekho dashboard e.",
    color: "from-cyan-500 to-sky-600",
  },
];

const steps = [
  {
    step: "01",
    title: "Create Your Account",
    desc: "Email diye free account khulo — matro 30 seconds.",
  },
  {
    step: "02",
    title: "Find Your Group",
    desc: "Subject ba university diye search koro, perfect group khuje nao.",
  },
  {
    step: "03",
    title: "Start Learning",
    desc: "One click e join koro ar shathe shathe study shuru koro.",
  },
];

const groups = [
  {
    name: "CSE 3rd Year — Data Structures",
    subject: "Computer Science",
    members: 248,
    tags: ["DSA", "Weekly Quiz"],
    gradient: "from-indigo-500 to-blue-600",
    online: 34,
  },
  {
    name: "HSC Physics Crash Course",
    subject: "Physics",
    members: 512,
    tags: ["HSC", "MCQ Practice"],
    gradient: "from-emerald-500 to-teal-600",
    online: 76,
  },
  {
    name: "IELTS Band 8 Preparation",
    subject: "English",
    members: 189,
    tags: ["IELTS", "Speaking"],
    gradient: "from-orange-500 to-amber-600",
  },
  {
    name: "Medical Admission Biology",
    subject: "Biology",
    members: 634,
    tags: ["Medical", "Daily Test"],
    gradient: "from-rose-500 to-pink-600",
    online: 91,
  },
  {
    name: "UI/UX Design Beginners",
    subject: "Design",
    members: 157,
    tags: ["Figma", "Portfolio"],
    gradient: "from-violet-500 to-purple-600",
    online: 22,
  },
  {
    name: "Math Olympiad Squad",
    subject: "Mathematics",
    members: 321,
    tags: ["Olympiad", "Problem Solving"],
    gradient: "from-cyan-500 to-sky-600",
    online: 48,
  },
];

const testimonials = [
  {
    name: "Nusrat Jahan",
    role: "CSE Student, BUET",
    text: "StudyCircle er group e join kore amar DSA er doubt gulo khub easily clear hoyeche. Members ra khub helpful!",
    initials: "NJ",
    gradient: "from-indigo-500 to-blue-600",
  },
  {
    name: "Rakib Hasan",
    role: "HSC Candidate 2025",
    text: "Physics er weekly quiz na thakle amar prep eta eto strong hobe na. Best platform for group study!",
    initials: "RH",
    gradient: "from-emerald-500 to-teal-600",
  },
  {
    name: "Tania Akter",
    role: "IELTS Aspirant",
    text: "Speaking practice partner khuje pawya khub kothin chilo. Ekhane group e join kore shob solve hoye gese.",
    initials: "TA",
    gradient: "from-rose-500 to-pink-600",
  },
];

/* ----------------------------- COMPONENT ----------------------------- */

const HomePage = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div id="home" className="min-h-screen bg-white text-slate-800 antialiased">
      {/* ================= NAVBAR ================= */}

      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden">
        {/* Decorative blobs */}
        <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-indigo-300/40 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 top-20 h-80 w-80 rounded-full bg-violet-300/40 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-sky-200/50 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-2 lg:px-8">
          {/* Left content */}
          <div className="text-center lg:text-left">
            <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
              <Sparkles className="h-3.5 w-3.5" />
              Trusted by 12,500+ students
            </span>

            <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
              Learn Better,{" "}
              <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600 bg-clip-text text-transparent">
                Together.
              </span>
            </h1>

            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg lg:mx-0">
              Join thousands of students in study groups that match your
              subject, level, and goals. Discuss doubts, share notes, and ace
              your exams — all in one place.
            </p>

            {/* Search bar */}
            <form
              onSubmit={(e) => e.preventDefault()}
              className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row lg:mx-0"
            >
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search subject, group or university…"
                  className="w-full rounded-xl border border-slate-200 bg-white/90 py-3.5 pl-11 pr-4 text-sm text-slate-800 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:shadow-indigo-500/40"
              >
                Find Groups
              </button>
            </form>

            {/* Trust points */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-slate-500 lg:justify-start">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-500" /> 100% Free
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-500" /> No credit
                card
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-500" /> Cancel
                anytime
              </span>
            </div>
          </div>

          {/* Right visual — mockup card */}
          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="absolute inset-0 -rotate-3 rounded-3xl bg-gradient-to-br from-indigo-500 to-violet-600 opacity-10" />
            <div className="relative rounded-3xl border border-slate-200 bg-white p-5 shadow-2xl shadow-slate-300/40">
              {/* Header */}
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-indigo-500 to-blue-600 text-sm font-bold text-white">
                    DS
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      Data Structures
                    </p>
                    <p className="text-xs text-slate-500">
                      248 members · 34 online
                    </p>
                  </div>
                </div>
                <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-600">
                  Live
                </span>
              </div>

              {/* Chat mock */}
              <div className="mt-4 space-y-3">
                <div className="flex gap-2.5">
                  <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-slate-100 text-xs font-bold text-slate-600">
                    AR
                  </span>
                  <div className="rounded-2xl rounded-tl-sm bg-slate-100 px-3.5 py-2 text-sm text-slate-700">
                    Recursion er base case ta bujhlam na 😅
                  </div>
                </div>
                <div className="flex flex-row-reverse gap-2.5">
                  <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-indigo-100 text-xs font-bold text-indigo-600">
                    You
                  </span>
                  <div className="rounded-2xl rounded-tr-sm bg-gradient-to-r from-indigo-600 to-violet-600 px-3.5 py-2 text-sm text-white">
                    Base case = jekhane function stop hoy. Example diye bujhiye
                    dicchi 👇
                  </div>
                </div>
                <div className="flex gap-2.5">
                  <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-emerald-100 text-xs font-bold text-emerald-600">
                    SM
                  </span>
                  <div className="rounded-2xl rounded-tl-sm bg-slate-100 px-3.5 py-2 text-sm text-slate-700">
                    Eto fast reply! Thanks vai 🔥
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="mt-4 flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5">
                <MessageSquare className="h-4 w-4 text-slate-400" />
                <span className="text-xs text-slate-400">
                  Type your message…
                </span>
              </div>
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-5 -left-4 hidden rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-xl sm:block">
              <div className="flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-emerald-100 text-emerald-600">
                  <Users className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-sm font-bold text-slate-900">+2.4k</p>
                  <p className="text-xs text-slate-500">joined this week</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats strip */}
        <div className="relative border-y border-slate-200 bg-slate-50/70">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-8 sm:px-6 md:grid-cols-4 lg:px-8">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <p className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
                  {s.value}
                </p>
                <p className="mt-1 text-xs font-medium uppercase tracking-wide text-slate-500 sm:text-sm">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FEATURES ================= */}
      <section
        id="features"
        className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8"
      >
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-indigo-600">
            Features
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Everything you need to study smarter
          </h2>
          <p className="mt-4 text-slate-600">
            Ekta group study platform jekhane collaboration, resources ar
            accountability — shob ek jaygay.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => {
            const Icon = f.icon;
            return (
              <div
                key={f.title}
                className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-100"
              >
                <span
                  className={`inline-grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br ${f.color} text-white shadow-lg`}
                >
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-lg font-bold text-slate-900">
                  {f.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {f.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>
      {/* all groups */}
      <AllGroups />
      {/* ================= HOW IT WORKS ================= */}
      <section id="how" className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-semibold uppercase tracking-wider text-indigo-600">
              How it works
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Start studying in 3 easy steps
            </h2>
          </div>

          <div className="relative mt-14 grid gap-8 md:grid-cols-3">
            {/* Connecting line */}
            <div className="pointer-events-none absolute left-0 right-0 top-8 hidden h-px bg-gradient-to-r from-transparent via-indigo-300 to-transparent md:block" />

            {steps.map((s) => (
              <div
                key={s.step}
                className="relative rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm"
              >
                <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-gradient-to-br from-indigo-600 to-violet-600 text-xl font-extrabold text-white shadow-lg shadow-indigo-500/30">
                  {s.step}
                </span>
                <h3 className="mt-5 text-lg font-bold text-slate-900">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= POPULAR GROUPS ================= */}
      <section
        id="groups"
        className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8"
      >
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-sm font-semibold uppercase tracking-wider text-indigo-600">
              Popular Groups
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Join a group that fits you
            </h2>
            <p className="mt-3 max-w-xl text-slate-600">
              Hazar hazar active group er moddhe tomari jonno perfect ta khuje
              nao.
            </p>
          </div>
          <a
            href="#"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-indigo-300 hover:text-indigo-600"
          >
            View all groups
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {groups.map((g) => (
            <article
              key={g.name}
              className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-100"
            >
              {/* Top */}
              <div className="flex items-start justify-between">
                <span
                  className={`grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br ${g.gradient} text-sm font-bold text-white shadow-lg`}
                >
                  {g.subject.slice(0, 2).toUpperCase()}
                </span>
                {g.online && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-600">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    {g.online} online
                  </span>
                )}
              </div>

              <h3 className="mt-4 text-base font-bold text-slate-900 group-hover:text-indigo-600">
                {g.name}
              </h3>
              <p className="mt-1 text-xs font-medium text-slate-500">
                {g.subject}
              </p>

              {/* Tags */}
              <div className="mt-3 flex flex-wrap gap-1.5">
                {g.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Footer */}
              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                <span className="inline-flex items-center gap-1.5 text-sm text-slate-500">
                  <Users className="h-4 w-4" />
                  {g.members} members
                </span>
                <button className="rounded-lg bg-indigo-50 px-3.5 py-1.5 text-sm font-semibold text-indigo-600 transition hover:bg-indigo-600 hover:text-white">
                  Join
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ================= TESTIMONIALS ================= */}
      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-semibold uppercase tracking-wider text-indigo-600">
              Testimonials
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Loved by students everywhere
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {testimonials.map((t) => (
              <figure
                key={t.name}
                className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="flex gap-0.5 text-amber-400">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-slate-700">
                  “{t.text}”
                </blockquote>
                <figcaption className="mt-5 flex items-center gap-3 border-t border-slate-100 pt-4">
                  <span
                    className={`grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br ${t.gradient} text-xs font-bold text-white`}
                  >
                    {t.initials}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      {t.name}
                    </p>
                    <p className="text-xs text-slate-500">{t.role}</p>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-violet-600 to-purple-700 px-6 py-14 text-center shadow-2xl shadow-indigo-500/30 sm:px-12">
          <div className="pointer-events-none absolute -left-16 -top-16 h-56 w-56 rounded-full bg-white/10 blur-2xl" />
          <div className="pointer-events-none absolute -bottom-16 -right-16 h-56 w-56 rounded-full bg-white/10 blur-2xl" />

          <div className="relative">
            <h2 className="mx-auto max-w-2xl text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Ready to start your study journey?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-indigo-100">
              Join free today and connect with thousands of learners who are
              achieving their goals together.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href="#groups"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-indigo-700 shadow-lg transition hover:bg-slate-100 sm:w-auto"
              >
                Join for Free
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/40 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-white/10 sm:w-auto"
              >
                <Clock className="h-4 w-4" />
                Book a Demo
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="border-t border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-4">
            {/* Brand */}
            <div className="md:col-span-1">
              <a href="#home" className="flex items-center gap-2">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 text-white">
                  <GraduationCap className="h-5 w-5" />
                </span>
                <span className="text-lg font-bold text-slate-900">
                  Study<span className="text-indigo-600">Circle</span>
                </span>
              </a>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-600">
                The easiest way for students to find study groups, share
                knowledge, and grow together.
              </p>
              <div className="mt-5 flex gap-3">
                {[
                  { Icon: Globe, href: "#" },
                  { Icon: Share2, href: "#" },
                  { Icon: MessageCircle, href: "#" },
                  { Icon: Mail, href: "mailto:hello@studycircle.com" },
                ].map(({ Icon, href }, i) => (
                  <a
                    key={i}
                    href={href}
                    className="grid h-9 w-9 place-items-center rounded-lg border border-slate-200 bg-white text-slate-500 transition hover:border-indigo-300 hover:text-indigo-600"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>

            {/* Links */}
            {[
              {
                title: "Product",
                items: ["Features", "Groups", "Pricing", "Roadmap"],
              },
              {
                title: "Company",
                items: ["About", "Careers", "Blog", "Contact"],
              },
              {
                title: "Support",
                items: ["Help Center", "Privacy Policy", "Terms", "Community"],
              },
            ].map((col) => (
              <div key={col.title}>
                <h4 className="text-sm font-bold uppercase tracking-wide text-slate-900">
                  {col.title}
                </h4>
                <ul className="mt-4 space-y-2.5">
                  {col.items.map((item) => (
                    <li key={item}>
                      <a
                        href="#"
                        className="text-sm text-slate-600 transition hover:text-indigo-600"
                      >
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-6 sm:flex-row">
            <p className="text-sm text-slate-500">
              © {new Date().getFullYear()} StudyCircle. All rights reserved.
            </p>
            <p className="text-sm text-slate-500">
              Made with <span className="text-rose-500">♥</span> for students
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
