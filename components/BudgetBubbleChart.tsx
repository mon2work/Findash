import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import { BudgetItem } from '../types';

interface BudgetBubbleChartProps {
  data: BudgetItem[];
  width?: number;
  height?: number;
}

const BudgetBubbleChart: React.FC<BudgetBubbleChartProps> = ({ data, width = 600, height = 400 }) => {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove(); // Clear previous render

    const pack = d3.pack<BudgetItem>()
      .size([width, height])
      .padding(15);

    // Transform data into hierarchy
    const root = d3.hierarchy<{ children: BudgetItem[] }>({ children: data })
      .sum((d: any) => d.amount || 0);

    const nodes = pack(root as any).descendants().slice(1); // Remove root node

    // Color scale
    const color = d3.scaleOrdinal()
      .range(['#10B981', '#059669', '#34D399', '#065F46', '#6EE7B7']);

    const node = svg.selectAll('.node')
      .data(nodes)
      .enter()
      .append('g')
      .attr('class', 'node')
      .attr('transform', d => `translate(${d.x},${d.y})`);

    // Bubbles
    node.append('circle')
      .attr('r', d => d.r)
      .style('fill', (d, i) => color(i.toString()) as string)
      .style('opacity', 0.9)
      .style('cursor', 'pointer')
      .on('mouseover', function() {
        d3.select(this).style('opacity', 1).attr('stroke', '#fff').attr('stroke-width', 2);
      })
      .on('mouseout', function() {
        d3.select(this).style('opacity', 0.9).attr('stroke', 'none');
      });

    // Icons (Simulated with foreignObject for simplicity or text)
    // For robust React + D3 integration, usually we render React components at the coordinates.
    // However, to keep it within D3 for this specific request:
    node.append('foreignObject')
      .attr('x', d => -d.r / 1.5)
      .attr('y', d => -d.r / 1.5)
      .attr('width', d => d.r * 1.35)
      .attr('height', d => d.r * 1.35)
      .append('xhtml:div')
      .style('display', 'flex')
      .style('justify-content', 'center')
      .style('align-items', 'center')
      .style('height', '100%')
      .style('color', 'white')
      .html((d: any) => {
        // Simplified icon representation for D3
        return `<div class="flex flex-col items-center">
                  <span class="text-xs font-bold">$${d.data.amount.toLocaleString()}</span>
                  <span class="text-[10px] text-white/80">${d.data.category}</span>
                </div>`;
      });

  }, [data, width, height]);

  return (
    <div className="flex justify-center items-center py-8">
      <svg ref={svgRef} width={width} height={height} className="overflow-visible" />
    </div>
  );
};

export default BudgetBubbleChart;