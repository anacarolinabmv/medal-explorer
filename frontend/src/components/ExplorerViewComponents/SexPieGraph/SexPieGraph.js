import * as d3 from "d3";
import "./sexPieGraph.css";
import { NoData } from "../../NoData/NoData";
import { explorerStore } from "../../../views/explorer/explorerStore";

const HEIGHT = 245;
const COLORS = { M: "#379b86", F: "#00474b" };

export function SexPieGraph() {
	const data = explorerStore.get("medalsBySex").map((d) => [d.sex, d.gold_count + d.silver_count + d.bronze_count]);

	if (data.length === 0) return NoData();

	const appContainer = document.querySelector("#app-container");
	const padding = 72;

	const width = (appContainer.getBoundingClientRect().width - padding) / 3 - 32;
	const height = 245;

	const svg = d3.create("svg").attr("id", "svg-sex");
	const g = svg.append("g").attr("transform", `translate(${width / 2}, ${HEIGHT / 2})`);

	const pie = d3.pie().value((d) => d[1]);

	const radius = Math.min(height, width) / 2 - 25;

	const arcGenerator = d3.arc().innerRadius(0).outerRadius(radius);

	g.selectAll("path")
		.data(pie(data))
		.join("path")
		.attr("d", arcGenerator)
		.attr("fill", (d) => COLORS[d.data[0]])
		.attr("stroke", "#333")
		.style("stroke-width", "1px")
		.style("opacity", 0.7);

	svg
		.selectAll("mySlices")
		.data(pie(data))
		.enter()
		.append("text")
		.text((d) => d.data[0])
		.attr(
			"transform",
			(d) => `translate(${arcGenerator.centroid(d)[0] + width / 2}, ${arcGenerator.centroid(d)[1] + height / 2})`,
		)
		.style("text-anchor", "middle")
		.style("font-size", 12)
		.style("font-weight", "bold");

	svg
		.selectAll("mySlices")
		.data(pie(data))
		.enter()
		.append("text")
		.text((d) => d.data[1])
		.attr(
			"transform",
			(d) =>
				`translate(${arcGenerator.centroid(d)[0] * 2.4 + width / 2}, ${arcGenerator.centroid(d)[1] * 2.5 + height / 2})`,
		)
		.style("text-anchor", "middle")
		.style("font-size", 12);

	// 	function resize() {''

	// 	}

	// 	const resizeObserver = new ResizeObserver(resize);
	// 	resizeObserver.observe(appContainer);
	// 	resize();

	// 	explorerStore.setState({ graphObservers: [...explorerStore.get("graphObservers"), resizeObserver] });

	return svg.node();
}
