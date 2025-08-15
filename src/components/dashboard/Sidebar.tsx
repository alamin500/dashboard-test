"use client";
import { Activity, FileText, Search, Plus, Settings } from "lucide-react";

const Sidebar = () => {
  return (
    <aside className="w-64 bg-white border-r border-gray-200 min-h-screen p-6">
      <h2 className="text-lg font-semibold text-gray-900 mb-6">Monitor</h2>
      <nav className="space-y-2">
        <a
          href="#"
          className="flex items-center space-x-3 text-gray-600 hover:text-gray-900 py-2 px-3 rounded-lg"
        >
          <Activity className="w-4 h-4" />
          <span>Model Activity</span>
        </a>
        <a
          href="#"
          className="flex items-center space-x-3 text-gray-600 hover:text-gray-900 py-2 px-3 rounded-lg"
        >
          <FileText className="w-4 h-4" />
          <span>Offline Metrics</span>
        </a>
        <a
          href="#"
          className="flex items-center space-x-3 text-white bg-[#7e64de] py-2 px-3 rounded-lg"
        >
          <Search className="w-4 h-4 " />
          <span>Query Insights</span>
        </a>
        <a
          href="#"
          className="flex items-center space-x-3 text-gray-600 hover:text-gray-900 py-2 px-3 rounded-lg"
        >
          <Plus className="w-4 h-4" />
          <span>Data Health</span>
        </a>
        <a
          href="#"
          className="flex items-center space-x-3 text-gray-600 hover:text-gray-900 py-2 px-3 rounded-lg"
        >
          <Settings className="w-4 h-4" />
          <span>Train Health</span>
        </a>
      </nav>
    </aside>
  );
};

export default Sidebar;
