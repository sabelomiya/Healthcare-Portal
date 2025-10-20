'use client';

import { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';

interface DataPoint {
  date: string;
  heartRate: number;
  steps: number;
  sleep: number;
}

interface BiometricChartProps {
  data: DataPoint[];
  metric: 'heartRate' | 'steps' | 'sleep';
  color: string;
  unit: string;
}

export function BiometricChart({ data, metric, color, unit }: BiometricChartProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);
  const [hoveredPoint, setHoveredPoint] = useState<{ x: number; y: number; value: number; date: string } | null>(null);

  useEffect(() => {
    if (!svgRef.current || !data.length) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();

    const margin = { top: 20, right: 30, bottom: 40, left: 60 };
    const width = svgRef.current.clientWidth - margin.left - margin.right;
    const height = 300 - margin.top - margin.bottom;

    const g = svg
      .append('g')
      .attr('transform', `translate(${margin.left},${margin.top})`);

    // Parse dates
    const parseDate = d3.timeParse('%Y-%m-%d');
    const formattedData = data.map(d => ({
      date: parseDate(d.date)!,
      value: d[metric],
    }));

    // Scales
    const x = d3.scaleTime()
      .domain(d3.extent(formattedData, d => d.date) as [Date, Date])
      .range([0, width]);

    const y = d3.scaleLinear()
      .domain([0, d3.max(formattedData, d => d.value)! * 1.1])
      .range([height, 0]);

    // Grid lines (horizontal only for cleaner look)
    g.append('g')
      .attr('class', 'grid')
      .attr('opacity', 0.1)
      .call(
        d3.axisLeft(y)
          .tickSize(-width)
          .tickFormat(() => '')
      );

    // X axis
    g.append('g')
      .attr('transform', `translate(0,${height})`)
      .call(d3.axisBottom(x).ticks(5))
      .selectAll('text')
      .style('fill', 'currentColor')
      .style('font-size', '12px');

    // Y axis
    g.append('g')
      .call(d3.axisLeft(y).ticks(5))
      .selectAll('text')
      .style('fill', 'currentColor')
      .style('font-size', '12px');

    // Y axis label
    g.append('text')
      .attr('transform', 'rotate(-90)')
      .attr('y', -45)
      .attr('x', -height / 2)
      .attr('text-anchor', 'middle')
      .style('fill', 'currentColor')
      .style('font-size', '12px')
      .style('font-weight', '600')
      .text(unit);

    // Line path
    const line = d3.line<{ date: Date; value: number }>()
      .x(d => x(d.date))
      .y(d => y(d.value))
      .curve(d3.curveMonotoneX);

    // Gradient for area
    const gradientId = `gradient-${metric}`;
    const gradient = svg.append('defs')
      .append('linearGradient')
      .attr('id', gradientId)
      .attr('x1', '0%')
      .attr('y1', '0%')
      .attr('x2', '0%')
      .attr('y2', '100%');

    gradient.append('stop')
      .attr('offset', '0%')
      .attr('stop-color', color)
      .attr('stop-opacity', 0.3);

    gradient.append('stop')
      .attr('offset', '100%')
      .attr('stop-color', color)
      .attr('stop-opacity', 0);

    // Area under line
    const area = d3.area<{ date: Date; value: number }>()
      .x(d => x(d.date))
      .y0(height)
      .y1(d => y(d.value))
      .curve(d3.curveMonotoneX);

    g.append('path')
      .datum(formattedData)
      .attr('fill', `url(#${gradientId})`)
      .attr('d', area);

    // Main line with shadow
    g.append('path')
      .datum(formattedData)
      .attr('fill', 'none')
      .attr('stroke', color)
      .attr('stroke-width', 3)
      .attr('d', line)
      .style('filter', 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))');

    // Dots with interactions
    g.selectAll('.dot')
      .data(formattedData)
      .enter()
      .append('circle')
      .attr('class', 'dot')
      .attr('cx', d => x(d.date))
      .attr('cy', d => y(d.value))
      .attr('r', 5)
      .attr('fill', color)
      .attr('stroke', 'white')
      .attr('stroke-width', 2)
      .style('cursor', 'pointer')
      .style('filter', 'drop-shadow(0 2px 3px rgba(0,0,0,0.2))')
      .on('mouseenter', function(event, d) {
        d3.select(this)
          .transition()
          .duration(200)
          .attr('r', 7)
          .attr('stroke-width', 3);
        
        setHoveredPoint({
          x: x(d.date),
          y: y(d.value),
          value: d.value,
          date: d.date.toLocaleDateString('en-US', { 
            month: 'short', 
            day: 'numeric',
            year: 'numeric'
          }),
        });
      })
      .on('mouseleave', function() {
        d3.select(this)
          .transition()
          .duration(200)
          .attr('r', 5)
          .attr('stroke-width', 2);
        
        setHoveredPoint(null);
      });

    // Add animation on load
    const totalLength = (g.select('path[stroke]').node() as SVGPathElement)?.getTotalLength() || 0;
    
    g.select('path[stroke]')
      .attr('stroke-dasharray', totalLength)
      .attr('stroke-dashoffset', totalLength)
      .transition()
      .duration(1500)
      .ease(d3.easeLinear)
      .attr('stroke-dashoffset', 0);

  }, [data, metric, color, unit]);

  return (
    <div className="relative w-full">
      <svg
        ref={svgRef}
        width="100%"
        height="300"
        className="text-foreground"
        role="img"
        aria-label={`${metric} chart showing ${unit} over time`}
      />
      {hoveredPoint && (
        <div
          ref={tooltipRef}
          className="absolute bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 px-4 py-3 rounded-lg shadow-xl text-sm pointer-events-none border border-gray-200 dark:border-gray-700 z-10"
          style={{
            left: `${hoveredPoint.x + 60}px`,
            top: `${hoveredPoint.y + 20}px`,
            transform: 'translate(-50%, -100%)',
          }}
        >
          <div className="font-semibold text-gray-700 dark:text-gray-300 mb-1">
            {hoveredPoint.date}
          </div>
          <div className="text-lg font-bold" style={{ color }}>
            {Math.round(hoveredPoint.value)} {unit}
          </div>
        </div>
      )}
    </div>
  );
}