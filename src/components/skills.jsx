function Skills() {
  const skills = [
  "HTML5",
  "CSS3",
  "JavaScript",
  "React",
  "Git",
  "GitHub",
  "MySQL"
];
  return (
    <section id="skills" className="section">
      <h2>Skills</h2>

      <div className="skills">
        {skills.map((skill) => (
          <div className="skill-card" key={skill}>
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;