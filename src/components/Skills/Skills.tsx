import { HiSparkles } from 'react-icons/hi';
import { FiActivity, FiCode, FiDatabase, FiSmartphone, FiTool } from 'react-icons/fi';
import { skills } from '../../data/constants';

const icons = [HiSparkles, FiActivity, FiCode, FiDatabase, FiSmartphone, FiTool];

export default function Skills() {
  return (
    <section className="wrap block" id="skills">
      <h2>
        Technical skills<span>.</span>
      </h2>
      <div className="profile-grid">
        {skills.map((group, index) => {
          const Icon = icons[index] ?? FiCode;
          return (
            <article className={group.example ? 'panel focus-skill' : 'panel'} key={group.title}>
              <h3>
                <Icon /> {group.title}
              </h3>
              {group.example && <p>{group.example}</p>}
              <div className="chips">
                {group.skills.map((skill) => (
                  <span key={skill.name}>{skill.name}</span>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
