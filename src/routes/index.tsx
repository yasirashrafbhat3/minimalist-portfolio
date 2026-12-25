import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { SiteNav } from "@/components/portfolio/SiteNav";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { Projects } from "@/components/portfolio/Projects";
import { Skills } from "@/components/portfolio/Skills";
import { Contact } from "@/components/portfolio/Contact";
import { OwnerTerminal } from "@/components/portfolio/OwnerTerminal";
import { getCustomProjects } from "@/lib/owner-api";
import type { Project } from "@/content/portfolio";

const title = "Yasir Ashraf Bhat — AI/ML Engineering & RAG Portfolio";
const description =
  "Portfolio of Yasir Ashraf Bhat, third-year B.Tech AIML student at Atria Institute of Technology, Bengaluru, building projects in AI/ML, Generative AI, RAG, and data pipelines.";

export const Route = createFileRoute("/")({
  loader: async () => {
    const customProjects = await getCustomProjects();
    return { customProjects };
  },
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const initial = Route.useLoaderData();
  const [customProjects, setCustomProjects] = useState<Project[]>(initial.customProjects ?? []);

  return (
    <>
      <SiteNav />
      <main>
        <Hero />
        <About />
        <Projects customProjects={customProjects} />
        <Skills />
        <Contact />
      </main>
      <OwnerTerminal customProjects={customProjects} onProjectsChange={setCustomProjects} />
    </>
  );
}
