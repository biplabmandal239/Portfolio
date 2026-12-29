import { ProjectItem } from '../types/portfolio';

export default function ProjectArtwork({ project }: { project: ProjectItem }) {
  const { image, imageAlt, imageLayout } = project;
  if (!Array.isArray(image)) {
    return (
      <img className="project-art" data-layout={imageLayout} src={image} alt={imageAlt ?? ''} />
    );
  }

  // The two App Store screenshots form a continuous scene.
  return (
    <span className="project-art screenshot-pair" role="img" aria-label={imageAlt}>
      {image.map((src) => (
        <img key={src} src={src} alt="" />
      ))}
    </span>
  );
}
