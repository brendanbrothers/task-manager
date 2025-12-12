"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

interface Task {
  id: number;
  title: string;
  description?: string | null;
  dueDate?: string | null;
  completed: boolean;
  createdAt: string;
  updatedAt: string;
}

type SortField = "id" | "title" | "description" | "dueDate" | "completed" | "createdAt" | "updatedAt";
type SortDirection = "asc" | "desc";

export default function DetailsPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [sortField, setSortField] = useState<SortField>("id");
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc");

  useEffect(() => {
    fetch("/api/tasks")
      .then((res) => res.json())
      .then((data) => {
        setTasks(data);
        setIsLoading(false);
      });
  }, []);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  const sortedTasks = [...tasks].sort((a, b) => {
    let aValue: any = a[sortField];
    let bValue: any = b[sortField];

    // Handle null/undefined values
    if (aValue == null && bValue == null) return 0;
    if (aValue == null) return 1;
    if (bValue == null) return -1;

    // Handle dates
    if (sortField === "dueDate" || sortField === "createdAt" || sortField === "updatedAt") {
      aValue = aValue ? new Date(aValue).getTime() : 0;
      bValue = bValue ? new Date(bValue).getTime() : 0;
    }

    // Handle booleans
    if (sortField === "completed") {
      aValue = aValue ? 1 : 0;
      bValue = bValue ? 1 : 0;
    }

    // Handle strings
    if (typeof aValue === "string") {
      aValue = aValue.toLowerCase();
      bValue = bValue.toLowerCase();
    }

    if (aValue < bValue) return sortDirection === "asc" ? -1 : 1;
    if (aValue > bValue) return sortDirection === "asc" ? 1 : -1;
    return 0;
  });

  const formatDate = (dateString: string | null | undefined) => {
    if (!dateString) return "—";
    return new Date(dateString).toLocaleString();
  };

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) {
      return <span className="ml-1 text-gray-400">↕</span>;
    }
    return <span className="ml-1">{sortDirection === "asc" ? "↑" : "↓"}</span>;
  };

  if (isLoading) {
    return (
      <main className="p-8 max-w-7xl mx-auto">
        <p>Loading...</p>
      </main>
    );
  }

  return (
    <main className="p-8 max-w-7xl mx-auto">
      <div className="mb-6">
        <Link href="/" className="text-blue-500 hover:text-blue-600 underline">
          ← Back to Task Manager
        </Link>
        <h1 className="text-3xl font-bold mt-4">Task Details</h1>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full border-collapse border border-gray-300">
          <thead>
            <tr className="bg-gray-100">
              <th
                className="border border-gray-300 px-4 py-2 text-left cursor-pointer hover:bg-gray-200"
                onClick={() => handleSort("id")}
              >
                ID <SortIcon field="id" />
              </th>
              <th
                className="border border-gray-300 px-4 py-2 text-left cursor-pointer hover:bg-gray-200"
                onClick={() => handleSort("title")}
              >
                Title <SortIcon field="title" />
              </th>
              <th
                className="border border-gray-300 px-4 py-2 text-left cursor-pointer hover:bg-gray-200"
                onClick={() => handleSort("description")}
              >
                Description <SortIcon field="description" />
              </th>
              <th
                className="border border-gray-300 px-4 py-2 text-left cursor-pointer hover:bg-gray-200"
                onClick={() => handleSort("dueDate")}
              >
                Due Date <SortIcon field="dueDate" />
              </th>
              <th
                className="border border-gray-300 px-4 py-2 text-left cursor-pointer hover:bg-gray-200"
                onClick={() => handleSort("completed")}
              >
                Completed <SortIcon field="completed" />
              </th>
              <th
                className="border border-gray-300 px-4 py-2 text-left cursor-pointer hover:bg-gray-200"
                onClick={() => handleSort("createdAt")}
              >
                Created At <SortIcon field="createdAt" />
              </th>
              <th
                className="border border-gray-300 px-4 py-2 text-left cursor-pointer hover:bg-gray-200"
                onClick={() => handleSort("updatedAt")}
              >
                Updated At <SortIcon field="updatedAt" />
              </th>
            </tr>
          </thead>
          <tbody>
            {sortedTasks.length === 0 ? (
              <tr>
                <td colSpan={7} className="border border-gray-300 px-4 py-2 text-center text-gray-500">
                  No tasks found
                </td>
              </tr>
            ) : (
              sortedTasks.map((task) => (
                <tr key={task.id} className="hover:bg-gray-50">
                  <td className="border border-gray-300 px-4 py-2">{task.id}</td>
                  <td className="border border-gray-300 px-4 py-2 font-medium">{task.title}</td>
                  <td className="border border-gray-300 px-4 py-2">
                    {task.description || "—"}
                  </td>
                  <td className="border border-gray-300 px-4 py-2">
                    {formatDate(task.dueDate)}
                  </td>
                  <td className="border border-gray-300 px-4 py-2">
                    <span className={task.completed ? "text-green-600" : "text-gray-500"}>
                      {task.completed ? "✓ Yes" : "✗ No"}
                    </span>
                  </td>
                  <td className="border border-gray-300 px-4 py-2 text-sm text-gray-600">
                    {formatDate(task.createdAt)}
                  </td>
                  <td className="border border-gray-300 px-4 py-2 text-sm text-gray-600">
                    {formatDate(task.updatedAt)}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </main>
  );
}
