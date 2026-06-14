import * as d3 from 'd3';

class D3Service {
  createWordCloud(words: { text: string; value: number }[], width: number, height: number): d3.Selection<SVGSVGElement, unknown, null, undefined> {
    const svg = d3.create("svg")
      .attr("width", width)
      .attr("height", height);

    const layout = d3.layout.cloud()
      .size([width, height])
      .words(words)
      .padding(5)
      .rotate(() => ~~(Math.random() * 2) * 90)
      .font("Arial")
      .fontSize(d => Math.sqrt(d.value) * 10)
      .on("end", draw);

    layout.start();

    function draw(words: d3.layout.cloud.Word[]) {
      svg.append("g")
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

    return svg;
  }

  createNetworkGraph(nodes: { id: string }[], links: { source: string; target: string }[], width: number, height: number): d3.Selection<SVGSVGElement, unknown, null, undefined> {
    const svg = d3.create("svg")
      .attr("width", width)
      .attr("height", height);

    const simulation = d3.forceSimulation(nodes)
      .force("link", d3.forceLink(links).id(d => (d as { id: string }).id))
      .force("charge", d3.forceManyBody())
      .force("center", d3.forceCenter(width / 2, height / 2));

    const link = svg.append("g")
      .selectAll("line")
      .data(links)
      .join("line")
      .attr("stroke", "#999")
      .attr("stroke-opacity", 0.6);

    const node = svg.append("g")
      .selectAll("circle")
      .data(nodes)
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

    return svg;
  }
}

export const d3Service = new D3Service();

