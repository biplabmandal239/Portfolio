import { useState } from 'react';
import { isMobileApp } from '../../types/portfolio';
import { projects } from '../../data/constants';
import ProjectCard from '../Cards/ProjectCard/ProjectCard';
import { ProjectFilter, ProjectsProps } from './types';

const filters = [
  ['all', 'All projects'],
  ['web', 'Web'],
  ['mobile', 'Mobile']
] as const;

export default function Projects({ setOpenModal }: ProjectsProps) {
  const [filter, setFilter] = useState<ProjectFilter>('all');
  const visible = projects.filter(({ category }) => {
    if (filter === 'mobile') return isMobileApp(category);
    return filter === 'all' || category === 'Web App';
  });
  return (
    <section id="projects" className="wrap block">
      <div className="section-top">
        <h2>
          Selected projects<span>.</span>
        </h2>
        <div className="filters" role="group" aria-label="Filter by platform">
          {filters.map(([id, label]) => (
            <button key={id} aria-pressed={filter === id} onClick={() => setFilter(id)}>
              {label}
            </button>
          ))}
        </div>
      </div>
      <div className="projects" key={filter}>
        {visible.map((project) => (
          <ProjectCard key={project.id} project={project} setOpenModal={setOpenModal} />
        ))}
      </div>
    </section>
  );
}
