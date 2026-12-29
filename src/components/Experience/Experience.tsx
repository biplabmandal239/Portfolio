import { experiences } from '../../data/constants';
import { FiBriefcase } from 'react-icons/fi';

export default function Experience() {
  return (
    <section className="wrap block" id="experience">
      <h2>
        Work experience<span>.</span>
      </h2>
      {experiences.map((job) => (
        <article className="panel job" key={job.id}>
          <div>
            <div className="period">
              <FiBriefcase /> {job.date}
            </div>
            <h3>{job.company}</h3>
            <img className="company-logo" src={job.img} alt="" width={104} height={104} />
          </div>
          <div>
            <h3>{job.role}</h3>
            <p>{job.desc}</p>
            <div className="chips">
              {job.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}
