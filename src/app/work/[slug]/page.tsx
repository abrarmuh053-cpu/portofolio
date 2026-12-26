import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProjectDetailView from "@/components/pages/ProjectDetailView";
import { PROJECTS } from "@/data/portfolio";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return { title: "Proyek Tidak Ditemukan" };

  return {
    title: `${project.title} — Muh. Maulana Abrar`,
    description: project.description.id,
    openGraph: {
      title: `${project.title} — Muh. Maulana Abrar`,
      description: project.description.id,
      type: "article",
      images: [
        {
          url: project.imageUrl || "/og-image.png",
          width: 1200,
          height: 630,
          alt: project.title,
        },
      ],
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const idx = PROJECTS.findIndex((p) => p.slug === slug);
  if (idx === -1) notFound();

  const project = PROJECTS[idx];
  const nextProject =
    PROJECTS.length > 1 ? PROJECTS[(idx + 1) % PROJECTS.length] : null;

  return <ProjectDetailView project={project} nextProject={nextProject} />;
}
