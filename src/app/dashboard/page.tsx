"use client";
import { useState } from "react";
import {
  Search,
  Zap,
  BarChart3,
  Clock,
  X,
  FileText,
  Activity,
  TrendingUp,
  Plus,
  Settings,
  User,
  ChevronDown,
} from "lucide-react";

import P50LatencyTab from "@/components/dashboard/P50LatencyTab";
import AverageErrorsPercentTab from "@/components/dashboard/AverageErrorsPercentTab";
import QueryHistorySection from "@/components/dashboard/QueryHistorySection";
import AverageErrorsTab from "@/components/dashboard/AverageErrorsTab";
import Sidebar from "@/components/dashboard/Sidebar";

const DashboardPage = () => {
  const [timeRange, setTimeRange] = useState("Last 24 Hours");
  const [historyTimeRange, setHistoryTimeRange] = useState("Last Hour");
  const [activeTab, setActiveTab] = useState("average-errors");

  // Mock data for query history
  const queryHistory = [
    {
      operation: "rank",
      timestamp: "2025-07-15 16:20:49",
      userId: "c3a8f5b8-3a19-4840-a6b1-f3a726c0577b",
      latency: "0.30",
      status: "200",
      requestBody: "View",
      responseBody: "View",
    },
    {
      operation: "rank",
      timestamp: "2025-07-15 16:20:49",
      userId: "e146a7cc-babb-4502-96fb-f04d53a0c22d",
      latency: "0.78",
      status: "200",
      requestBody: "View",
      responseBody: "View",
    },
    {
      operation: "rank",
      timestamp: "2025-07-15 16:20:49",
      userId: "f8b9c1d2-e3f4-5678-9abc-def012345678",
      latency: "0.84",
      status: "200",
      requestBody: "View",
      responseBody: "View",
    },
    {
      operation: "rank",
      timestamp: "2025-07-15 16:20:49",
      userId: "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
      latency: "0.28",
      status: "200",
      requestBody: "View",
      responseBody: "View",
    },
    {
      operation: "rank",
      timestamp: "2025-07-15 16:20:49",
      userId: "b2c3d4e5-f6g7-8901-bcde-f23456789012",
      latency: "0.59",
      status: "503",
      requestBody: "View",
      responseBody: "View",
    },
    {
      operation: "rank",
      timestamp: "2025-07-15 16:20:49",
      userId: "c3d4e5f6-g7h8-9012-cdef-345678901234",
      latency: "0.88",
      status: "200",
      requestBody: "View",
      responseBody: "View",
    },
    {
      operation: "rank",
      timestamp: "2025-07-15 16:20:49",
      userId: "d4e5f6g7-h8i9-0123-def0-456789012345",
      latency: "0.86",
      status: "503",
      requestBody: "View",
      responseBody: "View",
    },
    {
      operation: "rank",
      timestamp: "2025-07-15 16:20:49",
      userId: "e5f6g7h8-i9j0-1234-ef01-567890123456",
      latency: "0.66",
      status: "200",
      requestBody: "View",
      responseBody: "View",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex">
        {/* Left Sidebar */}
        <Sidebar />

        {/* Main Content */}
        <main className="flex-1 p-6">
          {/* Query Requests Section */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
            <div className="flex items-center justify-between mb-6">
              <h1 className="text-2xl font-semibold text-gray-900">
                Query Requests
              </h1>
              <select
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
                className="border border-gray-300 rounded-md px-3 py-2 text-sm"
              >
                <option>Last 24 Hours</option>
                <option>Last 7 Days</option>
                <option>Last 30 Days</option>
              </select>
            </div>

            {/* Tabs */}
            <div className="border-b border-gray-200 mb-6">
              <div className="grid grid-cols-3 gap-6 mb-6">
                <div
                  onClick={() => setActiveTab("average-errors")}
                  className={`border border-purple-200 rounded-lg p-4 cursor-pointer transition-colors ${
                    activeTab === "average-errors"
                      ? "bg-[rgb(126,99,222)] text-white"
                      : "bg-purple-50 text-purple-900 hover:bg-purple-100"
                  }`}
                >
                  <div className="text-center">
                    <div>
                      <div className="flex items-center justify-center space-x-3 mb-2">
                        <BarChart3
                          className={`w-6 h-6 ${
                            activeTab === "average-errors"
                              ? "text-white"
                              : "text-purple-600"
                          }`}
                        />
                        <p
                          className={`text-sm font-medium ${
                            activeTab === "average-errors"
                              ? "text-white"
                              : "text-purple-600"
                          }`}
                        >
                          Average Errors
                        </p>
                      </div>
                      <p
                        className={`text-2xl font-bold ${
                          activeTab === "average-errors"
                            ? "text-white"
                            : "text-purple-900"
                        }`}
                      >
                        14,624,245
                      </p>
                    </div>
                  </div>
                </div>
                <div
                  onClick={() => setActiveTab("p50-latency")}
                  className={`border border-purple-200 rounded-lg p-4 cursor-pointer transition-colors ${
                    activeTab === "p50-latency"
                      ? "bg-[rgb(126,99,222)] text-white"
                      : "bg-purple-50 text-purple-900 hover:bg-purple-100"
                  }`}
                >
                  <div className="text-center">
                    <div className="">
                      <div className="flex items-center justify-center space-x-3 mb-2">
                        <Clock
                          className={`w-6 h-6 ${
                            activeTab === "p50-latency"
                              ? "text-white"
                              : "text-purple-600"
                          }`}
                        />
                        <p
                          className={`text-sm font-medium ${
                            activeTab === "p50-latency"
                              ? "text-white"
                              : "text-purple-600"
                          }`}
                        >
                          P50 Latency
                        </p>
                      </div>
                      <p
                        className={`text-2xl font-bold ${
                          activeTab === "p50-latency"
                            ? "text-white"
                            : "text-purple-900"
                        }`}
                      >
                        0.08 sec
                      </p>
                    </div>
                  </div>
                </div>
                <div
                  onClick={() => setActiveTab("average-errors-percent")}
                  className={`border border-purple-200 rounded-lg p-4 cursor-pointer transition-colors ${
                    activeTab === "average-errors-percent"
                      ? "bg-[rgb(126,99,222)] text-white"
                      : "bg-purple-50 text-purple-900 hover:bg-purple-100"
                  }`}
                >
                  <div className="text-center">
                    <div>
                      <div className="flex items-center justify-center space-x-3 mb-2">
                        <X
                          className={`w-6 h-6 ${
                            activeTab === "average-errors-percent"
                              ? "text-white"
                              : "text-purple-600"
                          }`}
                        />
                        <p
                          className={`text-sm font-medium ${
                            activeTab === "average-errors-percent"
                              ? "text-white"
                              : "text-purple-600"
                          }`}
                        >
                          Average Errors
                        </p>
                      </div>
                      <p
                        className={`text-2xl font-bold ${
                          activeTab === "average-errors-percent"
                            ? "text-white"
                            : "text-purple-900"
                        }`}
                      >
                        242 • 1.2%
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Tab Content - Average Errors (Active) */}
            {activeTab === "average-errors" && <AverageErrorsTab />}

            {/* Tab Content - P50 Latency */}
            {activeTab === "p50-latency" && (
              <P50LatencyTab
                historyTimeRange={historyTimeRange}
                setHistoryTimeRange={setHistoryTimeRange}
              />
            )}

            {/* Tab Content - Average Errors Percentage */}
            {activeTab === "average-errors-percent" && (
              <AverageErrorsPercentTab />
            )}

            {/* Chart */}
          </div>

          {/* Query History Section */}
          <QueryHistorySection
            historyTimeRange={historyTimeRange}
            setHistoryTimeRange={setHistoryTimeRange}
            queryHistory={queryHistory}
          />
        </main>
      </div>
    </div>
  );
};

export default DashboardPage;
