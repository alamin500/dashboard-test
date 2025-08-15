"use client";
import { Filter } from "lucide-react";

interface QueryHistoryItem {
  operation: string;
  timestamp: string;
  userId: string;
  latency: string;
  status: string;
  requestBody: string;
  responseBody: string;
}

interface QueryHistorySectionProps {
  historyTimeRange: string;
  setHistoryTimeRange: (value: string) => void;
  queryHistory: QueryHistoryItem[];
}

const QueryHistorySection = ({ 
  historyTimeRange, 
  setHistoryTimeRange, 
  queryHistory 
}: QueryHistorySectionProps) => {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold text-gray-900">
          Query History
        </h1>
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Filter requests"
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-md text-sm w-64"
            />
          </div>
          <select
            value={historyTimeRange}
            onChange={(e) => setHistoryTimeRange(e.target.value)}
            className="border border-gray-300 rounded-md px-3 py-2 text-sm"
          >
            <option>Last Hour</option>
            <option>Last 24 Hours</option>
            <option>Last 7 Days</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-3 px-4 font-medium text-gray-900">
                OPERATION
              </th>
              <th className="text-left py-3 px-4 font-medium text-gray-900">
                TIMESTAMP
              </th>
              <th className="text-left py-3 px-4 font-medium text-gray-900">
                USER_ID
              </th>
              <th className="text-left py-3 px-4 font-medium text-gray-900">
                LATENCY
              </th>
              <th className="text-left py-3 px-4 font-medium text-gray-900">
                STATUS
              </th>
              <th className="text-left py-3 px-4 font-medium text-gray-900">
                REQUEST BODY
              </th>
              <th className="text-left py-3 px-4 font-medium text-gray-900">
                RESPONSE BODY
              </th>
            </tr>
          </thead>
          <tbody>
            {queryHistory.map((query, index) => (
              <tr
                key={index}
                className="border-b border-gray-100 hover:bg-gray-50"
              >
                <td className="py-3 px-4 text-sm text-gray-900">
                  {query.operation}
                </td>
                <td className="py-3 px-4 text-sm text-gray-600">
                  {query.timestamp}
                </td>
                <td className="py-3 px-4 text-sm text-gray-600 font-mono">
                  {query.userId}
                </td>
                <td className="py-3 px-4 text-sm text-gray-600">
                  {query.latency}
                </td>
                <td className="py-3 px-4">
                  <span
                    className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                      query.status === "200"
                        ? "bg-green-100 text-green-800"
                        : "bg-red-100 text-red-800"
                    }`}
                  >
                    {query.status}
                  </span>
                </td>
                <td className="py-3 px-4">
                  <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                    {query.requestBody}
                  </button>
                </td>
                <td className="py-3 px-4">
                  <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                    {query.responseBody}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default QueryHistorySection;
