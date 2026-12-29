import ProjectArtwork from '../ProjectArtwork';
import { Dialog } from '@mui/material';
import { FiX, FiArrowUpRight } from 'react-icons/fi';
import { ProjectDetailsProps } from './types';

export default function ProjectDetails({ openModal, setOpenModal }: ProjectDetailsProps) {
  const project = openModal.project;
  const close = () => setOpenModal({ state: false, project: null });
  if (!project) return null;
  const appLabel =
    project.category === 'iOS App'
      ? 'View on the App Store'
      : project.category === 'Android App'
        ? 'View on Google Play'
        : 'View live app';

  return (
    <Dialog
      open={openModal.state}
      onClose={close}
      aria-labelledby="project-title"
      maxWidth="sm"
      fullWidth
      PaperProps={{ className: 'case-study' }}
    >
      <div className="case-head">
        <span>
          {project.category}
          {project.date && ' \u00b7 ' + project.date}
        </span>
        <button className="icon" aria-label="Close project details" onClick={close}>
          <FiX />
        </button>
      </div>
      <article>
        <ProjectArtwork project={project} />
        <h2 id="project-title">{project.title}</h2>
        <p>{project.description}</p>
        <div className="chips">
          {project.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
        <h3>My contributions</h3>
        <ul>
          {project.contributions.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <div className="actions">
          <a className="btn primary" href={project.webapp} target="_blank" rel="noreferrer">
            {appLabel}
            <FiArrowUpRight />
          </a>
          {project.showCodeButton && (
            <a className="btn" href={project.github}>
              View code
            </a>
          )}
        </div>
      </article>
    </Dialog>
  );
}
