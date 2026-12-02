import aquariumImage from './assets/aquarium.jpg' 
import grafanaImage from './assets/grafana-dashboard.png'
export const profile = {
  name: "Krisztina Molnar",
  tagline: "Third year SETU Creative computing student",
  about:
    "Under development will add later",
};

export const projects = [
  {
    title: "Aquarium Tracker",
     description: "This app helps replace manual tracking with digital recording, keeping your aquarium organised, environment friendly, and easy to manage.",
    link: "https://assignment-one-eswc.onrender.com",
    image: aquariumImage,
  },
  {
    title: "Grafana Dashboard (Demo)",
    description: "Grafana dashboard demo (Grafana + PostgreSQL + Docker).",
    link: null,
    details: "During my internship at the Walton Institute, I worked on a Grafana dashboard that visualizes data. For this portfolio I rebuilt it as a standalone demo.\n\nSkills learned:\n• Grafana for data visualization and provisioning dashboards as code\n• PostgreSQL for database design and management\n• Docker Compose for running Grafana and PostgreSQL together\n\n\nAll data shown in this demo is synthetic and generated for demonstration purposes.",
    image: grafanaImage,
 },
  {
    title: "Project Three sample pic", 
    description: "A short description of your third project.",
    link: "https://github.com/yourusername/project-three",
    image: "https://picsum.photos/seed/port3/400/300",
  },
];

export const socials = [
  { name: 'GitHub', url: 'https://github.com/AlienLimes', icon: 'Github' },
  { name: 'LinkedIn', url: 'https://linkedin.com/in/krisztina-molnar-setu', icon: 'Linkedin' },
  
];
