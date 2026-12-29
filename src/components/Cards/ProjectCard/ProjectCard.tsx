import ProjectArtwork from '../../ProjectArtwork';
import { FiArrowUpRight } from 'react-icons/fi';
import { ProjectCardProps } from './types';

export default function ProjectCard({ project, setOpenModal }: ProjectCardProps) {
  return (
    <button className="panel project" onClick={() => setOpenModal({ state: true, project })}>
      <span className="cover">
        <ProjectArtwork project={project} />
        <span className="platform-label">{project.category}</span>
      </span>
      <span className="card-body">
        <strong>
          {project.title} <FiArrowUpRight />
        </strong>
        <span className="muted">{project.description}</span>
        <span className="chips">
          {project.tags.slice(0, 3).map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </span>
      </span>
    </button>
  );
}
