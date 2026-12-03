import * as d3 from "d3";
import "./sexPieGraph.css";
import { NoData } from "../../NoData/NoData";
import { explorerStore } from "../../../views/explorer/explorerStore";

const COLORS = { M: "#379b86", F: "#00474b" };

const LEGEND_DATA = [
	{ label: "M", color: COLORS.M },
	{ label: "F", color: COLORS.F },
];

export function SexPieGraph() {
	const data = explorerStore.get("medalsBySex").map((d) => [d.sex, d.gold_count + d.silver_count + d.bronze_count]);

	if (data.length === 0) return NoData();

	const appContainer = document.querySelector("#app-container");

	const padding = 72;
	const height = 240;

	const svg = d3.create("svg").attr("id", "svg-sex");

	const pie = d3.pie().value((d) => d[1]);

	const arcGenerator = d3.arc().innerRadius(0);

	function resize() {
		svg.selectAll("*").remove();

		const width = (appContainer.getBoundingClientRect().width - padding) / 3 - 32;
		const radius = Math.min(height, width) / 2 - 25;

		svg.attr("viewBox", `0 0 ${width} ${height}`);

		const g = svg.append("g").attr("transform", `translate(${width / 2}, ${height / 2 - 10})`);

		arcGenerator.outerRadius(radius);

		// Slices
		g.selectAll("path")
			.data(pie(data))
			.join("path")
			.attr("d", arcGenerator)
			.attr("fill", (d) => COLORS[d.data[0]])
			.attr("stroke", "#333")
			.style("stroke-width", "1px")
			.style("opacity", 0.7);

		// Slices values
		svg
			.selectAll("mySlices")
			.data(pie(data))
			.enter()
			.append("text")
			.text((d) => d.data[1])
			.attr(
				"transform",
				(d) => `translate(${arcGenerator.centroid(d)[0] + width / 2}, ${arcGenerator.centroid(d)[1] + height / 2})`,
			)
			.style("text-anchor", "middle")
			.style("font-size", 12)
			.style("font-weight", "bold");

		// Add legend

		const legendItemWidth = 45;
		const legendWidth = 90;

		const legend = svg.append("g").attr("transform", `translate(${(width - legendItemWidth) / 2}, ${height - 10})`);
		const legendItem = legend
			.selectAll(".legend-item")
			.data(LEGEND_DATA)
			.enter()
			.append("g")
			.attr("class", "legend-item")
			.attr("transform", (d, i) => `translate(${i * 45},${0})`);

		legendItem
			.append("rect")
			.attr("width", 16.8)
			.attr("height", 14.4)
			.attr("rx", "4px")
			.attr("fill", (d) => d.color);

		legendItem
			.append("text")
			.attr("x", 20)
			.attr("y", 12)
			.text((d) => d.label)
			.style("font-size", 12)
			.style("font-weight", "bold");
	}

	const resizeObserver = new ResizeObserver(resize);

	resizeObserver.observe(appContainer);

	explorerStore.setState({ graphObservers: [...explorerStore.get("graphObservers"), resizeObserver] });

	resize();

	return svg.node();
}
