"use client";

import { ResponsiveContainer, AreaChart, Area, YAxis } from "recharts";
import { ChartDataPoint } from "@/hooks/useDashboardSimulation";

interface TemperatureChartProps {
  data: ChartDataPoint[];
  color: string;
}

export default function TemperatureChart({ data, color }: TemperatureChartProps) {
  return (
    <div className="h-12 w-full mt-2 -mb-2">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 5, right: 0, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="colorTemp" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={color} stopOpacity={0.3} />
              <stop offset="95%" stopColor={color} stopOpacity={0} />
            </linearGradient>
          </defs>
          <YAxis domain={['dataMin - 2', 'dataMax + 2']} hide />
          <Area 
            type="monotone" 
            dataKey="value" 
            stroke={color} 
            strokeWidth={2}
            fillOpacity={1} 
            fill="url(#colorTemp)" 
            isAnimationActive={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
