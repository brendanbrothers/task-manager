export default function About() {
  return (
    <main className="p-8 max-w-md mx-auto">
      <h1 className="text-3xl font-bold mb-6">About Task Manager</h1>
      
      <div className="space-y-4">
        <p className="text-gray-700">
          Task Manager is a simple and intuitive application to help you organize
          and track your daily tasks.
        </p>
        
        <div>
          <h2 className="text-xl font-semibold mb-2">Features</h2>
          <ul className="list-disc list-inside space-y-1 text-gray-700">
            <li>Add new tasks</li>
            <li>Mark tasks as complete</li>
            <li>Edit existing tasks</li>
            <li>Delete tasks</li>
            <li>Track completion progress</li>
          </ul>
        </div>
        
        <p className="text-sm text-gray-500 mt-6">
          Built with Next.js, React, and TypeScript
        </p>
      </div>
    </main>
  );
}

