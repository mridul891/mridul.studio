"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { toast } from "sonner";
import {
  ArrowUpRight,
  Calendar,
  Clock3,
  Download,
  Github,
  Globe,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import {
  contactMethods,
  education,
  experiences,
  featuredProjects,
  profile,
  skillCategoryOrder,
  socialLinks,
  techStack,
} from "@/data/portfolio";
import { socialIconMap } from "@/components/portfolio/icons";
import { SiteShell } from "@/components/portfolio/site-shell";

type ContributionDay = {
  date: string;
  count: number;
  level: number;
};

type RecentCommit = {
  repo: string;
  message: string;
  date: string;
  url: string;
};

type GithubActivityResponse = {
  username: string;
  generatedAt: string;
  currentYearContributions: number;
  lifetimeContributions: number;
  contributions: ContributionDay[];
  recentCommits: RecentCommit[];
  error?: string;
};

type ContactFormState = {
  name: string;
  email: string;
  message: string;
};

const contributionStyles = [
  "bg-white/[0.08]",
  "bg-emerald-400/25",
  "bg-emerald-400/45",
  "bg-emerald-400/65",
  "bg-emerald-400/85",
];

function SectionTitle({ title }: { title: string }) {
  return (
    <h2 className="mb-4 text-xs uppercase tracking-[0.14em] text-[#8a8a93]">
      {title}
    </h2>
  );
}

function formatDate(date: string): string {
  return new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function ContributionsPanel({
  data,
  loading,
}: {
  data: GithubActivityResponse | null;
  loading: boolean;
}) {
  const contributionDays = data?.contributions ?? [];
  const start = contributionDays[0]?.date;
  const end = contributionDays[contributionDays.length - 1]?.date;

  return (
    <div className="space-y-4 rounded-xl border border-white/10 bg-white/[0.02] p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] tracking-[0.08em] text-[#8d8d95]">
        <span>
          {start && end ? `${formatDate(start)} - ${formatDate(end)}` : "GitHub activity"}
        </span>
        <span className="font-medium text-[#c8c8d0]">
          {data?.currentYearContributions ?? 0} contributions this year
        </span>
      </div>

      <div className="overflow-x-auto">
        <div className="min-w-[760px]">
          {loading ? (
            <div className="grid grid-flow-col grid-rows-7 gap-[4px]">
              {Array.from({ length: 52 * 7 }).map((_, idx) => (
                <div key={idx} className="h-[10px] w-[10px] animate-pulse rounded-[2px] bg-white/[0.08]" />
              ))}
            </div>
          ) : contributionDays.length > 0 ? (
            <div className="grid grid-flow-col grid-rows-7 gap-[4px]">
              {contributionDays.map((cell) => (
                <div
                  key={cell.date}
                  title={`${cell.count} contribution${cell.count === 1 ? "" : "s"} on ${formatDate(cell.date)}`}
                  className={`h-[10px] w-[10px] rounded-[2px] ${
                    contributionStyles[Math.max(0, Math.min(4, cell.level))]
                  }`}
                />
              ))}
            </div>
          ) : (
            <p className="text-sm text-[#8d8d95]">
              GitHub activity could not be loaded right now.
            </p>
          )}
        </div>
      </div>

      {data?.recentCommits?.length ? (
        <div className="space-y-2 border-t border-white/10 pt-4">
          <p className="text-[11px] uppercase tracking-[0.12em] text-[#8a8a93]">
            Recent Commits
          </p>
          <ul className="space-y-2">
            {data.recentCommits.slice(0, 6).map((commit) => (
              <li key={`${commit.url}-${commit.date}`}>
                <Link
                  href={commit.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col rounded-md border border-transparent px-2 py-1.5 transition-colors hover:border-white/10 hover:bg-white/[0.02]"
                >
                  <span className="truncate text-[13px] text-[#d3d3da] group-hover:text-[#f0f0f0]">
                    {commit.message}
                  </span>
                  <span className="mt-0.5 text-[11px] text-[#8a8a93]">
                    {commit.repo} - {formatDate(commit.date)}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}

function validateContactForm(form: ContactFormState): string | null {
  if (!form.name.trim()) {
    return "Please enter your name.";
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(form.email.trim())) {
    return "Please enter a valid email address.";
  }

  if (form.message.trim().length < 15) {
    return "Please share at least 15 characters about your project.";
  }

  return null;
}

export function HomePage() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [activity, setActivity] = useState<GithubActivityResponse | null>(null);
  const [loadingActivity, setLoadingActivity] = useState(true);
  const [submittingForm, setSubmittingForm] = useState(false);
  const [contactForm, setContactForm] = useState<ContactFormState>({
    name: "",
    email: "",
    message: "",
  });

  const reduceMotion = useReducedMotion();

  const reveal = useMemo(
    () =>
      reduceMotion
        ? {}
        : {
            initial: { opacity: 0, y: 14 },
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true, amount: 0.15 },
            transition: { duration: 0.45, ease: "easeOut" as const },
          },
    [reduceMotion],
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % profile.roles.length);
    }, 2200);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function loadActivity() {
      try {
        const response = await fetch("/api/github", { cache: "no-store" });
        const json = (await response.json()) as GithubActivityResponse;

        if (!cancelled) {
          setActivity(json);
        }
      } catch {
        if (!cancelled) {
          setActivity(null);
        }
      } finally {
        if (!cancelled) {
          setLoadingActivity(false);
        }
      }
    }

    void loadActivity();

    return () => {
      cancelled = true;
    };
  }, []);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const validationError = validateContactForm(contactForm);
    if (validationError) {
      toast.error(validationError);
      return;
    }

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
    if (!accessKey) {
      toast.error("Missing NEXT_PUBLIC_WEB3FORMS_KEY in your environment.");
      return;
    }

    try {
      setSubmittingForm(true);

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `Portfolio inquiry from ${contactForm.name}`,
          from_name: "Mridul Portfolio",
          name: contactForm.name,
          email: contactForm.email,
          message: contactForm.message,
        }),
      });

      const payload = (await response.json()) as {
        success?: boolean;
        message?: string;
      };

      if (!response.ok || !payload.success) {
        throw new Error(payload.message || "Failed to submit form");
      }

      toast.success("Message sent successfully. I will get back to you soon.");
      setContactForm({ name: "", email: "", message: "" });
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Unable to send message right now.",
      );
    } finally {
      setSubmittingForm(false);
    }
  }

  return (
    <SiteShell>
      <section className="min-h-screen pb-14 pt-28 md:pt-36">
        <div className="mx-auto w-full max-w-3xl px-6 lg:px-0">
          <motion.div {...reveal} className="mb-8 flex items-center gap-4">
            <img
              src={profile.image}
              alt={profile.name}
              width={72}
              height={72}
              className="h-[72px] w-[72px] rounded-2xl border border-white/15 object-cover shadow-[0_8px_30px_rgba(0,0,0,0.35)]"
            />
            <div className="min-w-0 flex-1">
              <h1 className="text-2xl font-semibold tracking-tight text-[#f0f0f0] sm:text-3xl md:text-[2rem]">
                {profile.name}
              </h1>
              <p className="mt-1 text-sm font-medium text-[#9fa0a9] sm:text-[15px]">
                {profile.roles[roleIndex]}
              </p>
            </div>
          </motion.div>

          <motion.div
            {...reveal}
            transition={{ delay: 0.05, duration: 0.45, ease: "easeOut" }}
            className="mb-7 flex flex-wrap items-start gap-x-7 gap-y-4"
          >
            <div className="space-y-1">
              <div className="text-[10px] uppercase tracking-[0.14em] text-[#8a8a93]">
                Location
              </div>
              <div className="flex items-center gap-2 text-[14px] text-[#d0d0d7]">
                <MapPin className="h-[13px] w-[13px] text-[#8a8a93]" />
                {profile.location}
              </div>
            </div>
            <div className="space-y-1">
              <div className="text-[10px] uppercase tracking-[0.14em] text-[#8a8a93]">
                Email
              </div>
              <Link
                href={`mailto:${profile.email}`}
                className="flex items-center gap-2 text-[14px] text-[#d0d0d7] transition-colors hover:text-[#f0f0f0]"
              >
                <Mail className="h-[13px] w-[13px] text-[#8a8a93]" />
                {profile.email}
              </Link>
            </div>
            <div className="space-y-1">
              <div className="text-[10px] uppercase tracking-[0.14em] text-[#8a8a93]">
                Phone
              </div>
              <Link
                href={`tel:${profile.phone.replace(/\s+/g, "")}`}
                className="flex items-center gap-2 text-[14px] text-[#d0d0d7] transition-colors hover:text-[#f0f0f0]"
              >
                <Phone className="h-[13px] w-[13px] text-[#8a8a93]" />
                {profile.phone}
              </Link>
            </div>
          </motion.div>

          <motion.p
            {...reveal}
            transition={{ delay: 0.08, duration: 0.45, ease: "easeOut" }}
            className="mb-6 max-w-[70ch] text-[14.5px] leading-[1.85] text-[#b7b7bf]"
          >
            {profile.intro}
          </motion.p>

          <motion.div
            {...reveal}
            transition={{ delay: 0.11, duration: 0.45, ease: "easeOut" }}
            className="mb-10 flex flex-wrap items-center gap-3"
          >
            <Link
              href="/mridulResumeLatest.pdf"
              target="_blank"
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.06] px-3.5 py-2 text-sm font-medium text-[#ececf2] transition-colors hover:bg-white/[0.12]"
            >
              Download Resume <Download className="h-4 w-4" />
            </Link>
            <Link
              href={profile.github}
              target="_blank"
              className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-3.5 py-2 text-sm text-[#d0d0d7] transition-colors hover:bg-white/[0.05] hover:text-[#f0f0f0]"
            >
              GitHub Profile <ArrowUpRight className="h-4 w-4" />
            </Link>
          </motion.div>

          <motion.div
            {...reveal}
            transition={{ delay: 0.14, duration: 0.45, ease: "easeOut" }}
            className="mb-11 flex items-center gap-4"
          >
            {socialLinks.map((social) => {
              const Icon = socialIconMap[social.icon];
              return (
                <Link
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="text-[#8f8f99] transition-colors hover:text-[#f0f0f0]"
                >
                  <Icon className="h-[18px] w-[18px]" />
                </Link>
              );
            })}
          </motion.div>

          <motion.section {...reveal} className="mt-8">
            <SectionTitle title="Contributions" />
            <ContributionsPanel data={activity} loading={loadingActivity} />
          </motion.section>

          <motion.section {...reveal} className="mt-12">
            <SectionTitle title="Skills" />
            <div className="rounded-xl border border-white/10 bg-white/[0.02] p-5 sm:p-6">
              <p className="max-w-[46ch] text-[13.5px] leading-[1.7] text-[#b4b4bc] sm:text-sm">
                A TypeScript-first toolkit I reach for to build and ship
                full-stack products end to end.
              </p>

              <div className="mt-5 divide-y divide-white/[0.07]">
                {skillCategoryOrder.map((category, groupIndex) => {
                  const items = techStack.filter(
                    (tech) => tech.category === category,
                  );
                  if (items.length === 0) return null;

                  return (
                    <div
                      key={category}
                      className="grid gap-2.5 py-4 first:pt-0 last:pb-0 sm:grid-cols-[124px_1fr] sm:gap-6"
                    >
                      <h3 className="pt-1 text-[11px] uppercase tracking-[0.12em] text-[#7f7f88]">
                        {category}
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {items.map((tech, itemIndex) => (
                          <motion.span
                            key={tech.name}
                            {...(reduceMotion
                              ? {}
                              : {
                                  initial: { opacity: 0, y: 8 },
                                  whileInView: { opacity: 1, y: 0 },
                                  viewport: { once: true, amount: 0.4 },
                                  transition: {
                                    duration: 0.35,
                                    ease: "easeOut" as const,
                                    delay: (groupIndex * 4 + itemIndex) * 0.035,
                                  },
                                })}
                            className="group inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1.5 transition-[transform,border-color,background-color] duration-200 ease-out hover:-translate-y-0.5 hover:border-emerald-400/40 hover:bg-emerald-400/[0.06]"
                          >
                            <img
                              src={tech.icon}
                              alt=""
                              aria-hidden="true"
                              width={18}
                              height={18}
                              loading="lazy"
                              className="h-[18px] w-[18px] shrink-0 object-contain transition-transform duration-200 ease-out group-hover:scale-110"
                              style={
                                tech.invert ? { filter: "invert(1)" } : undefined
                              }
                            />
                            <span className="text-[13px] font-medium text-[#c3c3cc] transition-colors duration-200 group-hover:text-[#f4f4f6]">
                              {tech.name}
                            </span>
                          </motion.span>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.section>

          <motion.section {...reveal} className="mt-20">
            <SectionTitle title="Featured Projects" />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {featuredProjects.map((project) => (
                <article
                  key={project.name}
                  className="group overflow-hidden rounded-xl border border-white/10 bg-white/[0.02] transition-colors hover:border-white/20"
                >
                  <div className="relative aspect-video w-full border-b border-white/10">
                    <img
                      src={project.image}
                      alt={project.name}
                      className="h-full w-full object-cover opacity-90 transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="px-4 py-4 sm:px-5 sm:py-5">
                    <div className="mb-2 flex items-start justify-between">
                      <h3 className="text-[15px] font-medium tracking-tight text-[#f0f0f0] sm:text-base">
                        {project.name}
                      </h3>
                      <div className="flex gap-3">
                        {project.githubUrl ? (
                          <Link
                            href={project.githubUrl}
                            target="_blank"
                            className="text-[#8f8f99] transition-colors hover:text-[#f0f0f0]"
                          >
                            <Github className="h-[18px] w-[18px]" />
                          </Link>
                        ) : null}
                        {project.liveUrl ? (
                          <Link
                            href={project.liveUrl}
                            target="_blank"
                            className="text-[#8f8f99] transition-colors hover:text-[#f0f0f0]"
                          >
                            <Globe className="h-[18px] w-[18px]" />
                          </Link>
                        ) : null}
                      </div>
                    </div>
                    <p className="mb-4 text-[13.5px] leading-[1.75] text-[#b4b4bc] sm:text-[14px]">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap items-center gap-2">
                      {project.tech.map((item) => (
                        <span
                          key={`${project.name}-${item}`}
                          className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-1 text-[11px] text-[#b4b4bc]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </motion.section>

          <motion.section {...reveal} className="mt-20">
            <SectionTitle title="Experience" />
            <div className="relative">
              <div className="absolute bottom-2 left-[3px] top-2 w-px bg-white/10" />
              <ol className="space-y-10">
                {experiences.map((item) => (
                  <li key={`${item.company}-${item.period}`} className="relative pl-7">
                    <span className="absolute left-0 top-[7px] h-[7px] w-[7px] rounded-full bg-zinc-400 ring-4 ring-zinc-400/15" />
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2.5">
                      <div className="flex flex-wrap items-baseline gap-2">
                        <h3 className="text-[14px] font-medium tracking-tight text-[#efeff4] sm:text-[15px]">
                          {item.role}
                        </h3>
                        <span className="text-[#7f7f88]">·</span>
                        <span className="text-[13.5px] text-[#b4b4bc]">{item.company}</span>
                      </div>
                      <span className="text-xs tabular-nums text-[#8a8a93]">{item.period}</span>
                    </div>
                    <div className="mt-0.5 text-[12px] text-[#8a8a93]">{item.location}</div>
                    <p className="mt-3 text-[13.5px] leading-[1.7] text-[#b4b4bc] sm:text-[14px]">
                      {item.summary}
                    </p>
                    <ul className="mt-2 space-y-1">
                      {item.highlights.map((point) => (
                        <li
                          key={`${item.company}-${point}`}
                          className="flex items-start gap-2.5 text-[13px] leading-[1.6] text-[#b4b4bc] sm:text-[13.5px]"
                        >
                          <span className="mt-[8.5px] h-[3px] w-[3px] rounded-full bg-[#7f7f88]" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>
            </div>
          </motion.section>

          <motion.section {...reveal} className="mt-16 sm:mt-20">
            <SectionTitle title="Education" />
            <div className="rounded-xl border border-white/10 bg-white/[0.02] p-5">
              <p className="text-[15px] font-medium text-[#ececf2]">{education.degree}</p>
              <p className="mt-1 text-sm text-[#b4b4bc]">
                {education.institute} · {education.period}
              </p>
              <p className="mt-2 text-sm text-[#a4a4ad]">CGPA: {education.cgpa}</p>
            </div>
          </motion.section>

          <motion.section {...reveal} className="mt-24">
            <SectionTitle title="Let&apos;s Work Together" />
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <article className="flex flex-col rounded-xl border border-white/10 bg-white/[0.02] px-6 py-5">
                <div className="mb-5">
                  <h3 className="mb-1.5 text-lg font-medium text-[#e8e8ed]">Get in Touch</h3>
                  <p className="text-sm leading-[1.6] text-[#b4b4bc]">
                    Choose your preferred method and let&apos;s discuss your next project.
                  </p>
                </div>
                <div className="-mx-6 divide-y divide-white/10 border-y border-white/10">
                  {contactMethods.map((method) => (
                    <Link
                      key={method.title}
                      href={method.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-4 px-6 py-3.5 transition-colors hover:bg-white/[0.03]"
                    >
                      <div className="text-[#8f8f99] group-hover:text-[#f0f0f0]">
                        <ArrowUpRight className="h-[17px] w-[17px]" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="mb-0.5 text-sm font-medium text-[#e8e8ed]">{method.title}</p>
                        <p className="text-xs text-[#8a8a93]">{method.description}</p>
                      </div>
                    </Link>
                  ))}
                </div>
                <div className="mt-auto space-y-2.5 pt-5">
                  <div className="flex items-center gap-2.5 text-xs text-[#8a8a93]">
                    <Clock3 className="h-[13px] w-[13px] shrink-0" />
                    <span>Replies within 24 hours</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-xs text-[#8a8a93]">
                    <Calendar className="h-[13px] w-[13px] shrink-0" />
                    <span>Open to remote, freelance, and full-time roles</span>
                  </div>
                </div>
              </article>

              <article className="rounded-xl border border-white/10 bg-white/[0.02] px-6 py-5">
                <div className="mb-4">
                  <h3 className="mb-1.5 text-lg font-medium text-[#e8e8ed]">Send a Message</h3>
                  <p className="text-sm leading-[1.6] text-[#b4b4bc]">
                    Prefer writing first? Fill this form and I&apos;ll get back to you soon.
                  </p>
                </div>
                <form className="space-y-2.5" onSubmit={handleSubmit}>
                  <input
                    type="text"
                    value={contactForm.name}
                    onChange={(event) =>
                      setContactForm((prev) => ({ ...prev, name: event.target.value }))
                    }
                    placeholder="Full Name"
                    className="w-full rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-sm text-[#d7d7dd] placeholder:text-[#8a8a93] focus:border-white/25 focus:outline-none"
                  />
                  <input
                    type="email"
                    value={contactForm.email}
                    onChange={(event) =>
                      setContactForm((prev) => ({ ...prev, email: event.target.value }))
                    }
                    placeholder="Email Address"
                    className="w-full rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-sm text-[#d7d7dd] placeholder:text-[#8a8a93] focus:border-white/25 focus:outline-none"
                  />
                  <textarea
                    rows={5}
                    value={contactForm.message}
                    onChange={(event) =>
                      setContactForm((prev) => ({ ...prev, message: event.target.value }))
                    }
                    placeholder="Your Message"
                    className="w-full resize-none rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-sm text-[#d7d7dd] placeholder:text-[#8a8a93] focus:border-white/25 focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={submittingForm}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/[0.07] px-4 py-2.5 text-sm font-medium text-[#efeff4] transition-colors hover:bg-white/[0.12] disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    <span>{submittingForm ? "Sending..." : "Send Message"}</span>
                    <ArrowUpRight className="h-[14px] w-[14px]" />
                  </button>
                </form>
              </article>
            </div>
          </motion.section>

          <motion.section {...reveal} className="mt-16 sm:mt-20">
            <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4 sm:p-6">
              <div className="relative flex flex-col gap-5 md:flex-row md:items-center md:gap-8">
                <div className="flex flex-1 items-start gap-3.5">
                  <svg className="mt-0.5 h-5 w-5 shrink-0 text-[#7f7f88]" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M6 17h3l2-4V7H5v6h3zm8 0h3l2-4V7h-6v6h3z" />
                  </svg>
                  <p className="min-h-[3rem] text-sm leading-[1.7] text-[#b4b4bc]">
                    Great products are built through many thoughtful decisions. I enjoy making those decisions with teams that care about outcomes.
                  </p>
                </div>
                <div className="hidden h-12 w-px bg-white/10 md:block" />
                <div className="h-px w-full bg-white/10 md:hidden" />
                <div className="md:shrink-0">
                  <p className="text-center text-sm tabular-nums text-[#b4b4bc] md:text-left">
                    {activity?.lifetimeContributions ?? 0} lifetime GitHub contributions
                  </p>
                </div>
              </div>
            </div>
          </motion.section>
        </div>
      </section>
    </SiteShell>
  );
}
