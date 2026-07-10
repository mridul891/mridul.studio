import { SubpageLayout } from "@/components/portfolio/subpage-layout";
import { featuredProjects, techStack } from "@/data/portfolio";

export default function ComponentsPage() {
  return (
    <SubpageLayout
      title="Tech & Tooling"
      description="A concise snapshot of the stacks and tools I use frequently while building products."
    >
      <div className="space-y-4">
        <article className="rounded-xl border border-white/10 bg-white/[0.02] p-5">
          <h2 className="text-[15px] font-medium text-[#ececf2]">Core Technologies</h2>
          <div className="mt-3 flex flex-wrap gap-2.5">
            {techStack.map((item) => (
              <span
                key={item.name}
                className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 text-xs text-[#b4b4bc]"
              >
                {item.name}
              </span>
            ))}
          </div>
        </article>

        <article className="rounded-xl border border-white/10 bg-white/[0.02] p-5">
          <h2 className="text-[15px] font-medium text-[#ececf2]">Recent Project Stack Mix</h2>
          <div className="mt-3 space-y-3">
            {featuredProjects.map((project) => (
              <div key={project.name} className="rounded-lg border border-white/10 px-3.5 py-3">
                <p className="text-sm font-medium text-[#ececf2]">{project.name}</p>
                <p className="mt-1 text-xs text-[#8f9099]">{project.tech.join(" · ")}</p>
              </div>
            ))}
          </div>
        </article>
      </div>
    </SubpageLayout>
  );
}
