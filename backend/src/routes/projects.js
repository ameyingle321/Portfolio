const express = require("express");

const router = express.Router();

// Placeholder projects data (can be replaced with DB queries later)
const projects = [
  {
    id: 1,
    title: "E-Commerce Platform",
    description: "A full-stack e-commerce platform with product catalog, shopping cart, user authentication, and Stripe payment integration.",
    tech: ["React", "Node.js", "MongoDB", "Stripe", "Tailwind CSS"],
    image: "https://images.unsplash.com/photo-1557821552-17105176677c?w=800&q=80",
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
  },
  {
    id: 2,
    title: "Task Management App",
    description: "Collaborative task management tool with real-time updates, drag-and-drop boards, team workspaces, and notification system.",
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Socket.io"],
    image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800&q=80",
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
  },
  {
    id: 3,
    title: "Weather Dashboard",
    description: "Real-time weather dashboard with location-based forecasts, interactive maps, weather alerts, and historical data visualization.",
    tech: ["React", "OpenWeather API", "Chart.js", "CSS Modules"],
    image: "https://images.unsplash.com/photo-1592210454359-9043f067919b?w=800&q=80",
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
  },
];

// GET /api/projects - Get all projects
router.get("/", (req, res) => {
  res.json(projects);
});

// GET /api/projects/:id - Get single project
router.get("/:id", (req, res) => {
  const project = projects.find((p) => p.id === parseInt(req.params.id));
  if (!project) {
    return res.status(404).json({ error: "Project not found" });
  }
  res.json(project);
});

module.exports = router;
