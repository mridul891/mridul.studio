import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SubpageLayout } from "@/components/portfolio/subpage-layout";
import { aboutHighlights, education, experiences, profile } from "@/data/portfolio";

export default function AboutPage() {
  const role = experiences[0];

  return (
    <SubpageLayout
      title="About"
      description="A quick overview of my background, experience, and the kind of product engineering work I enjoy most."
    >
      <div className="space-y-4">
        <article className="rounded-xl border border-white/10 bg-white/[0.02] p-5">
          <h2 className="text-lg font-medium text-[#ececf2]">Background</h2>
          <p className="mt-2 text-[14.5px] leading-[1.8] text-[#b4b4bc]">
            I&apos;m {profile.name}, a full-stack developer from {profile.location}. I like turning
            rough product ideas into polished, usable software with clean interfaces and
            reliable backend integrations.
          </p>
        </article>

        <article className="rounded-xl border border-white/10 bg-white/[0.02] p-5">
          <h2 className="text-lg font-medium text-[#ececf2]">Education</h2>
          <p className="mt-2 text-[14.5px] leading-[1.8] text-[#b4b4bc]">
            {education.degree} at {education.institute} ({education.period})
          </p>
          <p className="mt-1 text-sm text-[#9fa0aa]">CGPA: {education.cgpa}</p>
        </article>

        {role ? (
          <article className="rounded-xl border border-white/10 bg-white/[0.02] p-5">
            <h2 className="text-lg font-medium text-[#ececf2]">Experience Snapshot</h2>
            <p className="mt-2 text-[14.5px] leading-[1.8] text-[#b4b4bc]">
              {role.role} at {role.company} ({role.period})
            </p>
            <p className="mt-2 text-[14px] leading-[1.75] text-[#a8a8b0]">{role.summary}</p>
          </article>
        ) : null}

        <article className="rounded-xl border border-white/10 bg-white/[0.02] p-5">
          <h2 className="text-lg font-medium text-[#ececf2]">Highlights</h2>
          <ul className="mt-3 space-y-2">
            {aboutHighlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-[14px] text-[#b4b4bc]">
                <span className="mt-[7px] h-[4px] w-[4px] rounded-full bg-[#8a8a93]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <Link
            href="/mridulResumeLatest.pdf"
            target="_blank"
            className="mt-4 inline-flex items-center gap-2 text-sm text-[#d7d7de] transition-colors hover:text-white"
          >
            View full resume <ArrowUpRight className="h-[14px] w-[14px]" />
          </Link>
        </article>
      </div>
    </SubpageLayout>
  );
}
