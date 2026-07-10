import { SiteShell } from "@/components/portfolio/site-shell";

type SubpageLayoutProps = {
  title: string;
  description: string;
  children: React.ReactNode;
};

export function SubpageLayout({
  title,
  description,
  children,
}: SubpageLayoutProps) {
  return (
    <SiteShell>
      <section className="min-h-[80vh] pb-16 pt-28 md:pt-36">
        <div className="mx-auto w-full max-w-3xl px-6 lg:px-0">
          <h1 className="text-3xl font-semibold tracking-tight text-[#f0f0f0] sm:text-4xl">
            {title}
          </h1>
          <p className="mt-3 max-w-2xl text-[15px] leading-[1.8] text-[#b4b4bc]">
            {description}
          </p>
          <div className="mt-10">{children}</div>
        </div>
      </section>
    </SiteShell>
  );
}
