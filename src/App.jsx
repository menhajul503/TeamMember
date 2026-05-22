import React from 'react';
import Card from './components/Card';
import { image1, image2, image3, image4, image5, image6 } from './assets/images';
import './Card.css';

const App = () => {

 const users = [
  {
    id: 1,
    name: "John Doe",
    role: "Software Engineer",
    description:
      "Passionate developer who loves building modern web applications.",
    skills: ["React", "JavaScript", "Node.js"],
    image:
      image1,
  },
  {
    id: 2,
    name: "Sarah Khan",
    role: "UI/UX Designer",
    description:
      "Creative designer focused on clean and user-friendly interfaces.",
    skills: ["Figma", "Adobe XD", "Photoshop"],
    image:
      image2,
  },
  {
    id: 3,
    name: "David Smith",
    role: "Backend Developer",
    description:
      "Expert in building scalable backend systems and APIs.",
    skills: ["Laravel", "Node.js", "MySQL"],
    image:
      image3,
  },
  {
    id: 4,
    name: "Ayesha Rahman",
    role: "Frontend Developer",
    description:
      "Specialist in responsive and interactive UI development.",
    skills: ["React", "Next.js", "Tailwind"],
    image:
      image4,
  },
  {
    id: 5,
    name: "Michael Lee",
    role: "Full Stack Developer",
    description:
      "Loves working on both frontend and backend technologies.",
    skills: ["React", "Node.js", "MongoDB"],
    image:
      image5,
  },
  {
    id: 6,
    name: "Nusrat Jahan",
    role: "Project Manager",
    description:
      "Ensures smooth project delivery and team coordination.",
    skills: ["Agile", "Scrum", "Leadership"],
    image:
      image6,
  },
];


  return (
    <div className="app">
      {users.map((user) => (
        <Card key={user.id} user={user} />
      ))}
    </div>
  )
}

export default App