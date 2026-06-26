function Projects() {
  const projects = [
    {
      title: "Restaurant Management System",
      description:
        "A restaurant management system developed to automate restaurant operations, including menu management, order processing, billing, and customer record management, improving overall efficiency."
    },
    
    {
      title: "Image Gallery",
      description:
        "A responsive image gallery developed using HTML, CSS, and JavaScript with an attractive layout and smooth user experience."
    },
    {
      title: "Web Forms",
      description:
        "A responsive web form created using HTML5, CSS, and JavaScript with built-in validation for user-friendly data collection."
    }
  ];

  return (
    <section id="projects" className="section">
      <h2>Projects</h2>

      <div className="projects">
        {projects.map((project) => (
          <div className="project-card" key={project.title}>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;