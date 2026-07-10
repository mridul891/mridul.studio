import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SubpageLayout } from "@/components/portfolio/subpage-layout";
import { profile, services } from "@/data/portfolio";

export default function ServicesPage() {
  return (
    <SubpageLayout
      title="Services"
      description="Ways I can help your team ship better web products with stronger user experience and engineering quality."
    >
      <div className="space-y-4">
        {services.map((service) => (
          <article
            key={service.title}
            className="rounded-xl border border-white/10 bg-white/[0.02] p-5"
          >
            <h2 className="text-lg font-medium text-[#ececf2]">{service.title}</h2>
            <p className="mt-2 text-sm leading-[1.75] text-[#b4b4bc]">
              {service.detail}
            </p>
          </article>
        ))}
        <article className="rounded-xl border border-white/10 bg-white/[0.02] p-5">
          <h2 className="text-lg font-medium text-[#ececf2]">Start a Conversation</h2>
          <p className="mt-2 text-sm leading-[1.75] text-[#b4b4bc]">
            Share your project goals and timeline. I&apos;ll suggest the fastest path
            from idea to production.
          </p>
          <Link
            href={`mailto:${profile.email}`}
            className="mt-4 inline-flex items-center gap-2 text-sm text-[#d7d7de] transition-colors hover:text-white"
          >
            Contact via email <ArrowUpRight className="h-[14px] w-[14px]" />
          </Link>
        </article>
      </div>
    </SubpageLayout>
  );
}
