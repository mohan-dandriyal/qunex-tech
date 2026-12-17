"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { LuPlus } from "react-icons/lu";
import type { Project, UiDataType } from "@/types/template.type";

type PortfolioFilterLabels = UiDataType["portfolioFilter"];

/** Filterable project grid (card-style06). */
export default function PortfolioFilter({ projects, categories, labels }: {
  projects: Project[]; categories: string[]; labels: PortfolioFilterLabels;
}) {
  const [filter, setFilter] = useState<string | null>(null);
  const shown = filter === null ? projects : projects.filter((project) => project.category === filter);
  return (
    <>
      <div className="qt-filters" role="group" aria-label={labels.filterProjects}>
        <button type="button" aria-pressed={filter === null} onClick={() => setFilter(null)}>{labels.viewAll}</button>
        {categories.map((category) => (
          <button key={category} type="button" aria-pressed={category === filter} onClick={() => setFilter(category)}>{category}</button>
        ))}
      </div>
      <div className="qt-work-grid" aria-live="polite">
        {shown.map((project) => (
          <Link key={project.slug} href={`/portfolio/${project.slug}`} className="qt-work-card">
            <Image src={project.image} alt="" fill sizes="(min-width: 992px) 33vw, (min-width: 640px) 50vw, 100vw" />
            <span className="qt-work-plus" aria-hidden="true"><LuPlus /></span>
            <span className="qt-work-body">
              <span>{project.category} · {project.type}</span>
              <strong>{project.title}</strong>
            </span>
          </Link>
        ))}
      </div>
    </>
  );
}
