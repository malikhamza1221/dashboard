import { FileText, Plus, Edit3, Trash2 } from "lucide-react";
import { useState } from "react";

const initialBlogs = [
  { id: 1, title: "10 Tips for Car Maintenance", author: "John Doe", views: 540 },
  { id: 2, title: "Top Electric Cars in 2025", author: "Sarah Khan", views: 872 },
  { id: 3, title: "How to Save on Fuel Costs", author: "Ali Raza", views: 400 },
  { id: 4, title: "Best Car Insurance Tips", author: "Ali Khan", views: 312 },
  { id: 5, title: "Future of Autonomous Cars", author: "Sara Ali", views: 720 },
];

export default function Blogs() {
  const [blogs, setBlogs] = useState(initialBlogs);

  const handleDelete = (id) => {
    if (confirm("Are you sure you want to delete this blog?")) {
      setBlogs(blogs.filter((blog) => blog.id !== id));
    }
  };

  const handleEdit = (id) => {
    const blogToEdit = blogs.find((blog) => blog.id === id);
    const newTitle = prompt("Edit blog title:", blogToEdit.title);
    const newAuthor = prompt("Edit author name:", blogToEdit.author);

    if (newTitle && newAuthor) {
      setBlogs(
        blogs.map((blog) =>
          blog.id === id ? { ...blog, title: newTitle, author: newAuthor } : blog
        )
      );
    }
  };

  return (
    <main className="p-2 sm:p-6 bg-gray-50 min-h-screen">
      {/* Header */}
      <h2 className="text-xl sm:text-2xl font-bold mb-6 flex items-center gap-2 text-gray-800">
        <FileText className="text-indigo-600" /> Blog Dashboard
      </h2>

      {/* Top Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mb-6">
        {/* Total Blogs */}
        <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm hover:shadow-md flex flex-col items-start">
          <span className="text-sm text-gray-500">Total Blogs</span>
          <span className="text-2xl sm:text-3xl font-bold text-gray-800">{blogs.length}</span>
        </div>

        {/* Add Blog */}
        <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm hover:shadow-md flex items-center justify-between cursor-pointer hover:bg-indigo-50">
          <span className="text-gray-700 font-semibold">Add New Blog</span>
          <Plus className="text-indigo-600 w-6 h-6" />
        </div>
      </div>

      {/* Blog Administration */}
      <div className="space-y-3">
        {blogs.map((blog) => (
          <div
            key={blog.id}
            className="bg-white rounded-2xl p-4 sm:p-5 shadow-sm hover:shadow-md flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-4"
          >
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 w-full">
              <span className="font-medium text-gray-700 sm:w-10">{blog.id}</span>
              <span className="text-gray-800 sm:w-60">{blog.title}</span>
              <span className="text-gray-600 sm:w-40">{blog.author}</span>
              <span className="text-gray-600 sm:w-24">{blog.views}</span>
            </div>
            <div className="flex gap-3 mt-2 sm:mt-0">
              <Trash2
                size={16}
                className="text-red-500 cursor-pointer hover:text-red-600 transition-colors"
                onClick={() => handleDelete(blog.id)}
              />
              <Edit3
                size={16}
                className="text-green-600 cursor-pointer hover:text-green-700 transition-colors"
                onClick={() => handleEdit(blog.id)}
              />
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
