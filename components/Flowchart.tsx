import React, { useEffect, useRef } from 'react';

interface FlowchartProps {
  chartData: string;
}

export const Flowchart: React.FC<FlowchartProps> = ({ chartData }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const renderChart = async () => {
      if (containerRef.current && chartData && window.mermaid) {
        try {
          // mermaid.render wants a unique ID.
          const id = `mermaid-chart-${Date.now()}`;
          const { svg } = await window.mermaid.render(id, chartData);
          if (containerRef.current) {
            containerRef.current.innerHTML = svg;
          }
        } catch (error) {
          console.error("Mermaid rendering error:", error);
          if (containerRef.current) {
            containerRef.current.innerHTML = `<div class="text-center"><p class="text-red-400">Could not render flowchart. The generated syntax might be invalid.</p><pre class="mt-2 text-xs bg-gray-900 p-2 rounded text-left">${chartData}</pre></div>`;
          }
        }
      }
    };
    renderChart();
  }, [chartData]);

  return <div ref={containerRef} className="p-4 flex justify-center items-center h-full w-full" />;
};
