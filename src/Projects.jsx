import React from 'react'

const projects = [
  {
    title: "Event Decoration website",
    description:
      "A stylish and responsive website built using HTML and CSS to showcase event decoration services with elegant layouts and visual appeal.",
    github: "https://ramyasrini2004.github.io/EventDecorationWebsite/",
  },
  {
    title: "Travel Website",
    description:
      "A dynamic travel booking site built using HTML, CSS, and JavaScript, featuring animated packages, destination galleries, and booking forms.",
    github: "https://ramyasrini2004.github.io/TravelWebsite/",
  },
  {
    title: "Typing Speed Test",
    description:
      "An interactive app made with HTML, CSS, and JavaScript to test typing speed and accuracy, with real-time timer and result tracking.",
    github: "https://ramyasrini2004.github.io/TypingTestSystem/",
  },
  {
    title: "To Do List",
    description:
      "A task management application built with HTML, CSS, and JavaScript, featuring Local Storage for saving tasks permanently in the browser.",
    github: "https://ramyasrini2004.github.io/TodoList/",
  },
  {
    title: "Weather App",
    description:
      "A console-based Java project with file handling for car addition, rental, and return operations.",
    github: " https://ramyasrini2004.github.io/WeatherApp/",
    demo: "#",
  },
  {
    title: "Humen Rescue Website",
    description:
      "A React.js platform to connect volunteers and organizations for helping homeless individuals, with a responsive UI and modular design.",
    github: "https://github.com/YourUsername/CarRentalSystem",
    demo: "#",
  },
];

export default function Projects() {
  return (
    <div className="projects-container">
      <h1 className="projects-title">My Projects</h1>
      <div className="projects-grid">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <h2>{project.title}</h2>
            <p>{project.description}</p>
            <div className="project-links">
              <a href={project.github} target="_blank" rel="noopener noreferrer">
                🔗 GitHub
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
