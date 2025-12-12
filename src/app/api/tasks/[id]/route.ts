import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

// PATCH /api/tasks/[id] - Update a task
export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const data = await request.json();
  const task = await prisma.task.update({
    where: { id: parseInt(id) },
    data,
  });
  return NextResponse.json(task);
}

// DELETE /api/tasks/[id] - Delete a task
export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  await prisma.task.delete({
    where: { id: parseInt(id) },
  });
  return NextResponse.json({ success: true });
}