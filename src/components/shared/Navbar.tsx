import { BarChart3, ChevronDown, FileText, Search, Zap } from "lucide-react";
import Link from "next/link";

const Navbar = () => {
  return (
    <div>
      <nav className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-8 h-8 bg-black rounded"></div>
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-600">
                Home / movie_feed_recs_prod
              </span>
              <ChevronDown className="w-4 h-4 text-gray-400" />
            </div>
          </div>

          <div className="flex items-center space-x-6 bg-purple-50 border-2 border-purple-100 rounded-[100px] px-4 py-2">
            <button className="flex items-center space-x-2 text-gray-600 hover:text-gray-900">
              <Search className="w-4 h-4" />
              <span>Search</span>
            </button>
            <button className="flex items-center space-x-2 text-gray-600 hover:text-gray-900">
              <Zap className="w-4 h-4" />
              <span>Simulate</span>
            </button>
            <button className="flex items-center space-x-2 text-purple-600 bg-purple-50 px-3 py-2 rounded-lg">
              <BarChart3 className="w-4 h-4" />
              <span>Monitor</span>
            </button>
            <button className="flex items-center space-x-2 text-gray-600 hover:text-gray-900">
              <FileText className="w-4 h-4" />
              <span>Overview</span>
            </button>
          </div>

          <div className="flex items-center space-x-6">
            <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center text-sm font-medium">
              J
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
