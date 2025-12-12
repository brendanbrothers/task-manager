import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

// GET /api/tasks - Fetch all tasks
export async function GET() {
  const tasks = await prisma.task.findMany({
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json(tasks);
}

// POST /api/tasks - Create a new task
export async function POST(request: Request) {
  const { title } = await request.json();
  const task = await prisma.task.create({
    data: { title },
  });
  return NextResponse.json(task);
}