import { useEffect, useRef } from 'react';
import Chart from 'chart.js/auto';
import { color, font } from '../tokens/web.js';

export default function BarChart({ data, unit, highlight }) {
  const canvasRef = useRef(null);
  const chartRef = useRef(null);

  useEffect(() => {
    if (!canvasRef.current) return;
    if (chartRef.current) { chartRef.current.destroy(); chartRef.current = null; }

    const bgColors = data.map(d =>
      String(d.x) === String(highlight) ? color.brand : color.chartInactive
    );

    const labelPlugin = {
      id: 'rhBarLabels',
      afterDatasetsDraw(chart) {
        const { ctx } = chart;
        const meta = chart.getDatasetMeta(0);
        meta.data.forEach((bar, i) => {
          const val = data[i].y;
          const isHL = String(data[i].x) === String(highlight);
          ctx.save();
          ctx.fillStyle = isHL ? '#FFFFFF' : color.text;
          ctx.font = `${isHL ? 800 : 600} 12px ${font.family}`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'bottom';
          ctx.fillText(`${val}${unit}`, bar.x, bar.y - 4);
          ctx.restore();
        });
      },
    };

    chartRef.current = new Chart(canvasRef.current, {
      type: 'bar',
      plugins: [labelPlugin],
      data: {
        labels: data.map(d => d.x),
        datasets: [{
          data: data.map(d => d.y),
          backgroundColor: bgColors,
          borderRadius: 4,
          borderSkipped: false,
        }],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: { enabled: false },
        },
        scales: {
          x: {
            grid: { color: color.border, borderDash: [4, 4] },
            ticks: { color: color.textSub, font: { family: font.family, size: 12 } },
            border: { display: false },
          },
          y: {
            grid: { color: color.border, borderDash: [4, 4] },
            ticks: {
              color: color.textSub,
              font: { family: font.family, size: 12 },
              callback: v => `${v}${unit}`,
            },
            border: { display: false },
          },
        },
      },
    });

    return () => { chartRef.current?.destroy(); chartRef.current = null; };
  }, [data, unit, highlight]);

  return (
    <div style={{ position: 'relative', height: 220, background: 'transparent' }}>
      <canvas ref={canvasRef} />
    </div>
  );
}
