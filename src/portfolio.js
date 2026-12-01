import aquariumImage from './assets/aquarium.jpg' 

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
    title: "Project Two sample pic",
    description: "One-line description of what it does.",
    link: "https://github.com/yourusername/project-two",
    image: "https://picsum.photos/seed/port2/400/300",
  },
  {
    title: "Project Three sample pic", // <-- Add this new one
    description: "A short description of your third project.",
    link: "https://github.com/yourusername/project-three",
    image: "https://picsum.photos/seed/port3/400/300",
  },
];

export const socials = [
  { name: 'GitHub', url: 'https://github.com/AlienLimes', icon: 'Github' },
  { name: 'LinkedIn', url: 'https://linkedin.com/in/krisztina-molnar-setu', icon: 'Linkedin' },
  
];
