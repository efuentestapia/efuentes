import React, { useRef, useEffect } from 'react';
import * as d3 from 'd3';
import * as d3Cloud from 'd3-cloud';

interface D3VisualizationProps {
  data: any;
  type: 'wordCloud' | 'networkGraph';
  width: number;
  height: number;
}

const D3Visualization: React.FC<D3VisualizationProps> = ({ data, type, width, height }) => {
  const d3Container = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    if (d3Container.current) {
      d3.select(d3Container.current).selectAll("*").remove();

      if (type === 'wordCloud') {
        const layout = d3Cloud.default()
          .size([width, height])
          .words(data)
          .padding(5)
          .rotate(() => ~~(Math.random() * 2) * 90)
          .font("Arial")
          .fontSize(d => Math.sqrt(d.value) * 10)
          .on("end", draw);

        layout.start();

        function draw(words: d3Cloud.Word[]) {
          d3.select(d3Container.current)
            .attr("width", width)
            .attr("height", height)
            .append("g")
            .attr("transform", `translate(${width / 2},${height / 2})`)
            .selectAll("text")
            .data(words)
            .enter().append("text")
            .style("font-size", d => `${d.size}px`)
            .style("font-family", "Arial")
            .attr("text-anchor", "middle")
            .attr("transform", d => `translate(${d.x},${d.y})rotate(${d.rotate})`)
            .text(d => d.text);
        }
      } else if (type === 'networkGraph') {
        const svg = d3.select(d3Container.current)
          .attr("width", width)
          .attr("height", height);

        const simulation = d3.forceSimulation(data.nodes)
          .force("link", d3.forceLink(data.links).id(d => (d as { id: string }).id))
          .force("charge", d3.forceManyBody())
          .force("center", d3.forceCenter(width / 2, height / 2));

        const link = svg.append("g")
          .selectAll("line")
          .data(data.links)
          .join("line")
          .attr("stroke", "#999")
          .attr("stroke-opacity", 0.6);

        const node = svg.append("g")
          .selectAll("circle")
          .data(data.nodes)
          .join("circle")
          .attr("r", 5)
          .attr("fill", "#69b3a2");

        node.append("title")
          .text(d => (d as { id: string }).id);

        simulation.on("tick", () => {
          link
            .attr("x1", d => (d as any).source.x)
            .attr("y1", d => (d as any).source.y)
            .attr("x2", d => (d as any).target.x)
            .attr("y2", d => (d as any).target.y);

          node
            .attr("cx", d => (d as any).x)
            .attr("cy", d => (d as any).y);
        });
      }
    }
  }, [data, type, width, height]);

  return <svg ref={d3Container} />;
};

export default D3Visualization;

