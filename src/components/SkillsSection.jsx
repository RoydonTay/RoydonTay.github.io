import { skillGroups } from "../content/skills.js";

export default function SkillsSection() {
  return (
    <section className="section section--ruled" id="skills" aria-labelledby="skills-title">
      <div className="container">
        <div className="section-head section-head--split">
          <h2 id="skills-title">python, pytorch, rag, and cloud tooling.</h2>
          <p className="lead">
            Languages, deep learning libraries, and production tooling used across projects and
            internships.
          </p>
        </div>
        <div className="skills-table-wrap">
          <table className="skills-table">
            <thead>
              <tr>
                <th scope="col">domain</th>
                <th scope="col">stack</th>
                <th scope="col">applied in</th>
              </tr>
            </thead>
            <tbody>
              {skillGroups.map((group) => (
                <tr key={group.title}>
                  <th scope="row" className="skills-table__domain">
                    {group.title}
                  </th>
                  <td>
                    <ul className="tag-list" aria-label={`${group.title} skills`}>
                      {group.skills.map((skill) => (
                        <li key={skill}>{skill}</li>
                      ))}
                    </ul>
                  </td>
                  <td className="skills-table__context">{group.context}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
