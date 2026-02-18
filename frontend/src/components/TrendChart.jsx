import React from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, Tooltip } from 'recharts';

const TrendChart = ({ data }) => {
    return (
        <div className="chart-container glass-panel">
            <h3>7-Day Trend</h3>
            <div style={{ height: '150px', width: '100%' }}>
                <ResponsiveContainer>
                    <BarChart data={data}>
                        <XAxis
                            dataKey="day"
                            stroke="var(--text-dim)"
                            fontSize={10}
                            tickLine={false}
                            axisLine={false}
                        />
                        <Tooltip
                            contentStyle={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '4px' }}
                            itemStyle={{ color: 'var(--accent)' }}
                            cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                        />
                        <Bar
                            dataKey="count"
                            fill="var(--surface2)"
                            radius={[2, 2, 0, 0]}
                            shape={(props) => <rect {...props} fill={props.payload.active ? 'var(--accent)' : 'var(--surface2)'} />}
                            animationDuration={1000}
                        />
                    </BarChart>
                </ResponsiveContainer>
            </div>
            <style>{`
        .chart-container {
          padding: 1rem;
          height: 220px;
        }
        .chart-container h3 {
          font-size: 0.9rem;
          color: var(--text-dim);
          margin-bottom: 1rem;
        }
      `}</style>
        </div>
    );
};

export default TrendChart;
