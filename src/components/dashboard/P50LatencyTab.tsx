"use client";
import { Filter } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ReferenceLine } from "recharts";

interface P50LatencyTabProps {
  historyTimeRange: string;
  setHistoryTimeRange: (value: string) => void;
}

const P50LatencyTab = ({ historyTimeRange, setHistoryTimeRange }: P50LatencyTabProps) => {
  return (
    <div className="bg-gray-50 rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-6">
          <div className="text-center">
            <div className="text-sm font-medium text-gray-600">
              Average
            </div>
            <div className="text-2xl font-bold text-gray-900">
              31ms
            </div>
          </div>
          <div className="w-px h-8 bg-gray-300"></div>
          <div className="text-center">
            <div className="text-sm font-medium text-purple-600">
              P99
            </div>
            <div className="text-2xl font-bold text-gray-900">
              48ms
            </div>
          </div>
          <div className="text-center">
            <div className="text-sm font-medium text-purple-600">
              P90
            </div>
            <div className="text-2xl font-bold text-gray-900">
              5ms
            </div>
          </div>
          <div className="text-center">
            <div className="text-sm font-medium text-orange-600">
              P50
            </div>
            <div className="text-2xl font-bold text-gray-900">
              8ms
            </div>
          </div>
        </div>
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

      {/* Latency Distribution Line Chart */}
      <div className="relative h-64 w-full">
        <LineChart
          width={800}
          height={200}
          data={[
            { time: "12:00", purple: 38, orange: 10, black: null },
            { time: "12:01", purple: 40, orange: 9, black: null },
            { time: "12:02", purple: 42, orange: 8, black: null },
            { time: "12:03", purple: 43, orange: 8, black: null },
            { time: "12:04", purple: 41, orange: 9, black: null },
            { time: "12:05", purple: 35, orange: 10, black: null },
            { time: "12:06", purple: 26, orange: 12, black: 10 },
            { time: "12:06", purple: 34, orange: 18, black: 3 },
            { time: "12:06", purple: 41, orange: 8, black: null },
            { time: "1.", purple: 26, orange: 8, black: null }
          ]}
          margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
          <XAxis 
            dataKey="time" 
            stroke="#6b7280"
            fontSize={12}
            tickLine={false}
            axisLine={false}
          />
          <YAxis 
            stroke="#6b7280"
            fontSize={12}
            tickLine={false}
            axisLine={false}
            domain={[0, 60]}
            ticks={[5, 15, 30, 45, 60]}
            tickFormatter={(value) => `${value}s`}
          />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: 'white', 
              border: '1px solid #e5e7eb',
              borderRadius: '8px',
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
            }}
          />
          <Line
            type="monotone"
            dataKey="purple"
            stroke="#8b5cf6"
            strokeWidth={2}
            dot={{ fill: "#8b5cf6", r: 3 }}
            activeDot={{ r: 4, stroke: "#8b5cf6", strokeWidth: 2, fill: "none" }}
          />
          <Line
            type="monotone"
            dataKey="orange"
            stroke="#f97316"
            strokeWidth={2}
            dot={{ fill: "#f97316", r: 3 }}
            activeDot={{ r: 4, stroke: "#f97316", strokeWidth: 2, fill: "none" }}
          />
          <Line
            type="monotone"
            dataKey="black"
            stroke="#000000"
            strokeWidth={2}
            dot={{ fill: "#000000", r: 3 }}
            activeDot={{ r: 4, stroke: "#000000", strokeWidth: 2, fill: "none" }}
            connectNulls={false}
          />
          <ReferenceLine
            x="12:06"
            stroke="#e5e7eb"
            strokeDasharray="5 5"
            strokeWidth={1}
          />
        </LineChart>
      </div>
    </div>
  );
};

export default P50LatencyTab;
