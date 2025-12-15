import prisma from "../config/db.js";

export const createProject = async (req, res) => {
  const project = await prisma.project.create({
    data: {
      name: req.body.name,
      ownerId: req.user.userId,
    },
  });

  res.status(201).json({ success: true, data: project });
};

export const getProjects = async (req, res) => {
  const projects = await prisma.project.findMany({
    where: { ownerId: req.user.userId },
  });

  res.json({ success: true, data: projects });
};
