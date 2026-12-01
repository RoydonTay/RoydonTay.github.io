const coursework = [
  "Machine Learning",
  "Natural Language Processing",
  "Big Data Systems for Data Science",
  "Mathematical Statistics",
  "Data Structures and Algorithms",
  "Database Management",
];

export default function About() {
  return (
    <section className="section band band--paper-2" id="about" aria-labelledby="about-title">
      <div className="container">
        <div className="about-split">
          <div className="about-split__head">
            <h2 id="about-title">NUS Data Science &amp; CS minor.</h2>
            <p className="about-meta">
              National University of Singapore, Aug 2023 to Present
            </p>
          </div>
          <div className="about-split__body">
            <p className="lead">
              Bachelor of Science in Data Science and Analytics, Minor in Computer Science (GPA
              4.58 / 5.00).
            </p>
            <p>
              My internships focus on LLM and agentic systems, semantic retrieval, recommender
              models, and applied deep learning, turning research architectures into evaluated,
              measurable workflows.
            </p>
            <ul className="tag-list" aria-label="Relevant NUS coursework">
              {coursework.map((course) => (
                <li key={course}>{course}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
