/* ESTE ES EL ÚNICO ARCHIVO QUE NECESITAS EDITAR PARA AGREGAR PROYECTOS.
   Los campos vacíos ("" o []) no se muestran en la página. */

const PROFILE = {
  github: "https://github.com/dante-garcial",
  linkedin: "https://www.linkedin.com/in/dante-gl/",
  cv: ""                      // cuando subas tu CV al repositorio: "cv.pdf" (sin teléfono)
};

/* Para agregar un proyecto, copia esta plantilla dentro del grupo que toque:
  {
    title: "Project name",
    meta: "Team of 4, 2026",          // contexto y año
    summary: "What problem it solves and what it does.",
    role: "What you did yourself.",
    result: "A number or a concrete outcome.",
    tools: ["Python", "Arduino"],
    image: "img/project.jpg", alt: "What the picture shows",
    links: [{ text: "Code", url: "https://github.com/..." }]
  },
*/
const GROUPS = [
  { name: "Experimental rocketry, Ignitia student group", projects: [
    { title: "Rocket motor test bench", meta: "Avionics team, 2025",
      summary: "A test bench to characterise experimental rocket motors, with a Kalman filter to clean up the measurements.",
      role: "I programmed the test bench.",
      result: "", tools: ["Kalman filter"], image: "", alt: "", links: [] },
    { title: "First flight computer", meta: "Avionics team, 2025",
      summary: "Prototype of the group's first flight computer for its rockets.",
      role: "I worked on the circuit design, component selection and programming.",
      result: "", tools: [], image: "", alt: "", links: [] }
  ]},
  { name: "Coursework, Tecnológico de Monterrey", projects: [
    { title: "Operational amplifier", meta: "Simulation",
      summary: "Simulation of an operational amplifier in Synopsys software.",
      role: "", result: "", tools: ["Synopsys"], image: "", alt: "", links: [] },
    { title: "Inductor model", meta: "Simulation",
      summary: "Simulation of an inductor in COMSOL Multiphysics.",
      role: "", result: "", tools: ["COMSOL Multiphysics"], image: "", alt: "", links: [] },
    { title: "DC motor speed control", meta: "Control systems",
      summary: "Speed control for a DC motor.",
      role: "", result: "", tools: [], image: "", alt: "", links: [] },
    { title: "Power supply", meta: "Power electronics",
      summary: "Development of a power supply.",
      role: "", result: "", tools: [], image: "", alt: "", links: [] }
  ]},
  { name: "Hackathons", projects: [
    { title: "Brain signal prediction model", meta: "Brain-Computer Interface Designers' Hackathon, 2025",
      summary: "Analysis of a dataset of SSVEP signals, the brain's response to flickering light, to build a prediction model.",
      role: "", result: "", tools: ["Python"], image: "", alt: "", links: [] }
  ]},
  { name: "Personal projects", projects: [] }   // se muestra sola cuando agregues el primero
];
