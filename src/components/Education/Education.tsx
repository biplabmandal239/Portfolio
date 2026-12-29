import { FiBookOpen } from 'react-icons/fi';
import { education } from '../../data/constants';

export default function Education() {
  return (
    <section className="wrap block" id="education">
      <h2>
        Education<span>.</span>
      </h2>
      <div className="profile-grid">
        {education.map((item) => (
          <article className="panel" key={item.id}>
            <div className="period">
              <FiBookOpen /> {item.date}
            </div>
            <h3>{item.degree}</h3>
            <p>
              {item.school} · {item.grade}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
