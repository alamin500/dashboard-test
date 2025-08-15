"use client";
import { AreaChart, Area, CartesianGrid, XAxis, YAxis, Tooltip } from "recharts";

const AverageErrorsTab = () => {
  return (
    <div className="bg-gray-50 rounded-lg p-6">
      {/* Performance Metrics Area Chart */}
      <div className="relative h-64 w-full">
        <AreaChart
          width={800}
          height={200}
          data={[
            { time: "13:30", value: 60 },
            { time: "14:30", value: 70 },
            { time: "15:30", value: 65 },
            { time: "16:30", value: 45 },
            { time: "17:30", value: 55 },
            { time: "18:30", value: 75 },
            { time: "19:30", value: 85 },
            { time: "20:30", value: 90 },
            { time: "21:30", value: 80 },
            { time: "22:30", value: 70 },
            { time: "23:30", value: 60 },
            { time: "0:30", value: 50 },
            { time: "1:30", value: 40 },
            { time: "2:30", value: 35 },
            { time: "3:30", value: 30 },
            { time: "4:30", value: 25 },
            { time: "5:30", value: 35 },
            { time: "6:30", value: 45 },
            { time: "7:30", value: 55 },
            { time: "8:30", value: 40 },
            { time: "9:30", value: 50 },
            { time: "10:30", value: 60 },
            { time: "11:30", value: 70 },
            { time: "12:30", value: 75 }
          ]}
          margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
        >
          <defs>
            <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0.1}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
          <XAxis 
            dataKey="time" 
            stroke="#6b7280"
            fontSize={12}
            tickLine={false}
            axisLine={false}
            interval={2}
          />
          <YAxis 
            stroke="#6b7280"
            fontSize={12}
            tickLine={false}
            axisLine={false}
            domain={[0, 100]}
            hide
          />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: 'white', 
              border: '1px solid #e5e7eb',
              borderRadius: '8px',
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
            }}
            formatter={(value) => [`${value}%`, 'Value']}
            labelFormatter={(label) => `Time: ${label}`}
          />
          <Area
            type="monotone"
            dataKey="value"
            stroke="#8b5cf6"
            strokeWidth={2}
            fill="url(#areaGradient)"
            dot={{ fill: "#8b5cf6", r: 3 }}
            activeDot={{ r: 4, stroke: "#8b5cf6", strokeWidth: 2, fill: "none" }}
          />
        </AreaChart>
      </div>
    </div>
  );
};

export default AverageErrorsTab;
