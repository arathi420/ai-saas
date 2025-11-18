import { Link, useLocation } from "react-router-dom";
import {
  Home,
  FileText,
  Hash,
  Image as ImageIcon,
  Scissors,
  Users,
  LogOut,
} from "lucide-react";
import { useUser } from "@clerk/clerk-react";

export default function Sidebar() {
  const location = useLocation();
  const { isSignedIn, user } = useUser();

  const menuItems = [
    { name: "Dashboard", path: "/ai", icon: <Home size={18} /> },
    { name: "Write Article", path: "/ai/write-article", icon: <FileText size={18} /> },
    { name: "Blog Titles", path: "/ai/blog-titles", icon: <Hash size={18} /> },
    { name: "Generate Images", path: "/ai/generate-images", icon: <ImageIcon size={18} /> },
    { name: "Remove Background", path: "/ai/remove-bg", icon: <Scissors size={18} /> },
    { name: "Remove Object", path: "/ai/remove-object", icon: <Scissors size={18} /> },
    { name: "Review Resume", path: "/ai/review-resume", icon: <FileText size={18} /> },
    { name: "community", path: "/ai/Community", icon:  <FileText  size={18} /> },

    
  ];

  return (
    <div className="w-60 h-screen bg-white border-r flex flex-col">
      {/* Top Branding / Profile */}
      <div className="p-4 flex items-center space-x-3 border-b">
        {isSignedIn && user?.imageUrl ? (
          <img
            src={user.imageUrl}
            alt="Profile"
            className="w-10 h-10 rounded-full"
          />
        ) : (
          <img
            src="/logo.png" // default logo
            alt="Quick AI Logo"
            className="w-10 h-10"
          />
        )}
        <div className="flex flex-col leading-tight">
          <span className="font-bold text-purple-600 text-sm">Quick AI</span>
          <span className="text-xs text-gray-500">AI Tools</span>
        </div>
      </div>

      {/* Menu Items */}
      <nav className="flex-1 p-2">
        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex items-center space-x-2 px-3 py-2 rounded-md mb-1 text-sm font-medium 
              ${location.pathname === item.path
                ? "bg-gradient-to-r from-indigo-500 to-purple-500 text-white"
                : "text-gray-700 hover:bg-gray-100"
              }`}
          >
            {item.icon}
            <span>{item.name}</span>
          </Link>
        ))}
      </nav>

    







    </div>
  );
}
