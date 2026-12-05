import * as d3 from "d3";
import "./ageBarGraph.css";
import { NoData } from "../../NoData/NoData";
import { explorerStore } from "../../../views/explorer/explorerStore";
import { globalStore } from "../../../store";

const HEIGHT = 245;
const MAX_BAR_WIDTH = 45;
const BAR_COLOR = "#379b86";

export function AgeBarGraph() {
	const data = explorerStore.get("medalsByAge");
	const explorerView = globalStore.get("views")?.explorer;

	if (data.length === 0) return NoData();

	const buckets = data.reduce((acc, d) => {
		const age = d.age;

		const bucket =
			age < 15 ? "<15"
			: age >= 35 ? "35+"
			: `${Math.floor(age / 5) * 5} - ${Math.floor(age / 5) * 5 + 4}`;

		const medals = +d.gold_count + +d.silver_count + +d.bronze_count;

		acc[bucket] = (acc[bucket] || 0) + medals;
		return acc;
	}, {});

	const appContainer = document.querySelector("#app-container");
	const svgContainer = explorerView.querySelector("#age-graph .svg-container");

	const svg = d3.create("svg").attr("id", "svg-age");

	const maxMedalCount = Math.max(...Object.values(buckets));

	const bars = svg.append("g");

	bars.selectAll(".bar").data(Object.entries(buckets)).join("rect").attr("class", "bar").attr("fill", BAR_COLOR);

	const xAxis = svg.append("g").attr("class", "x-axis");
	const yAxis = svg.append("g").attr("class", "y-axis");

	function resize() {
		const padding = 72;

		const width = (appContainer.getBoundingClientRect().width - padding) / 3;
		svg.attr("viewBox", `0 0 ${width} ${HEIGHT}`);

		const x = d3.scaleBand().range([0, width]).domain(Object.keys(buckets)).padding(0.2);
		const y = d3.scaleLinear().domain([0, maxMedalCount]).range([HEIGHT, 0]);

		const barWidth = Math.min(x.bandwidth(), MAX_BAR_WIDTH);
		bars
			.selectAll(".bar")
			.attr("height", (d) => HEIGHT - y(d[1]))
			.attr("y", (d) => y(d[1]))
			.attr("x", (d) => x(d[0]) + (x.bandwidth() - barWidth) / 2)
			.attr("width", barWidth);

		bars
			.selectAll(".bar-label")
			.data(Object.entries(buckets))
			.join("text")
			.attr("class", "bar-label")
			.attr("y", (d) => y(d[1]) - 5)
			.attr("x", (d) => x(d[0]) + x.bandwidth() / 2)
			.style("font-size", 12)
			.style("font-weight", "bold")
			.attr("text-anchor", "middle")
			.text((d) => d[1]);

		xAxis.attr("transform", `translate(0, ${HEIGHT + 5})`).call(d3.axisBottom(x).tickSize(0));
		yAxis.attr("transform", `translate(0, 0)`).call(d3.axisLeft(y).tickSize(-width).tickSizeOuter(0));

		yAxis.selectAll(".tick").attr("opacity", "0.5").attr("color", "#ccc");
		yAxis.selectAll(".tick line").lower();

		yAxis
			.append("text")
			.attr("class", "axis-label")
			.attr("transform", "rotate(-90)")
			.attr("x", -HEIGHT / 2)
			.attr("y", -48)
			.attr("text-anchor", "middle")
			.attr("fill", "currentColor")
			.attr("font-size", "12px")
			.attr("font-weight", "bold")
			.text("Number of medals");

		xAxis.select(".domain").remove();
		yAxis.select(".domain").remove();

		xAxis.selectAll(".tick text").attr("font-size", "12px").attr("font-weight", "bold");

		yAxis.lower();
		bars.raise();
	}

	const resizeObserver = new ResizeObserver(resize);
	resizeObserver.observe(appContainer);
	resize();

	explorerStore.setState({ graphObservers: [...explorerStore.get("graphObservers"), resizeObserver] });

	return svg.node();
}
