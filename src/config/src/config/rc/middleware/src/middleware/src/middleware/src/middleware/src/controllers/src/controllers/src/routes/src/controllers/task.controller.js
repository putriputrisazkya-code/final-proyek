import prisma from "../config/db.js";

export const createTask = async (req, res) => {
  const task = await prisma.task.create({
    data: {
      title: req.body.title,
      status: "pending",
      projectId: req.body.projectId,
      ownerId: req.user.userId,
    },
  });

  res.status(201).json({ success: true, data: task });
};

export const getTasks = async (req, res) => {
  const tasks = await prisma.task.findMany({
    where: { ownerId: req.user.userId },
  });

  res.json({ success: true, data: tasks });
};
