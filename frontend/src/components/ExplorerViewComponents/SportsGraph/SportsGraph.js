import "./sportsGraph.css";
import * as d3 from "d3";

import { NoData } from "../../NoData/NoData";
import { explorerStore } from "../../../views/explorer/explorerStore";

const LABEL_MAX_WIDTH = 100;
const MAX_BAR_HEIGHT = 30;

const HEIGHT = 180;

const MEDAL_COLORS = {
	gold: "#fcc419",
	silver: "#bbbbbb",
	bronze: "#bf814b",
};

function getMaxLabelWidth(data) {
	const ctx = document.createElement("canvas").getContext("2d");

	return Math.max(
		...data.map((d) => {
			ctx.font = "bold 12px sans-serif";
			return ctx.measureText(d.sport).width;
		}),
	);
}

function wrapAxisLabel(labels) {
	return labels.each(function () {
		const text = d3.select(this);
		const labelWidth = this.getBoundingClientRect().width;

		if (labelWidth < LABEL_MAX_WIDTH) return;

		const words = text.text().split(" ");
		text.text(null);

		text.append("tspan").attr("x", 0).attr("dy", "-0.5em").text(words.slice(0, 2).join(" "));

		text.append("tspan").attr("x", 0).attr("dy", "1em").text(words.slice(2, words.length).join(" "));
	});
}

export function SportsGraph() {
	const data = explorerStore.get("medalsBySport");
	if (data.length === 0) return NoData();

	const sportsData = data.slice(0, 5);

	// Max number of medals
	const maxCount = Math.max(...sportsData.map((d) => d.gold_count + d.silver_count + d.bronze_count));

	// Get the largest label width
	const maxLabelWidth = getMaxLabelWidth(sportsData);

	const marginLeft = Math.min(maxLabelWidth + 10, LABEL_MAX_WIDTH);

	// Y scale

	const barHeight = 30;
	const bandwidth = barHeight + 12.5;
	// const graphHeight = barHeight*
	const gap = 10;

	const y = d3
		.scaleBand()
		.domain(sportsData.map((d) => d.sport))
		.range([0, sportsData.length * (barHeight + gap)]);

	const stacked = d3.stack().keys(["gold_count", "silver_count", "bronze_count"])(sportsData);

	const appContainer = document.querySelector("#app-container");

	const svg = d3.create("svg").attr("id", "svg-sports");

	const bars = svg.append("g");

	const series = bars
		.selectAll("g.series")
		.data(stacked, (d) => d.key)
		.join("g")
		.attr("class", "series")
		.attr("fill", (d) => MEDAL_COLORS[d.key.split("_")[0]]);

	series
		.selectAll("rect")
		.data(
			(layer) => layer,
			(seg) => seg.data.sport,
		)
		.join("rect")
		.attr("y", (seg) => y(seg.data.sport))
		.attr("height", barHeight);

	// Add the medal counts on each bar
	series
		.selectAll("text")
		.data(
			(layer) => layer,
			(seg) => seg.data.sport,
		)
		.join("text")
		.attr("transform", "translate(0, 17)")
		.attr("text-anchor", "middle")
		.attr("fill", "#333")
		.attr("font-size", "12px")
		.attr("font-weight", "bold")
		.text((seg) => seg[1] - seg[0] || "");

	// Add y axis
	const yAxis = svg
		.append("g")
		.attr("class", "y-axis")
		.attr("font-size", "12px")
		.attr("font-weight", "bold")
		.call(d3.axisLeft(y).tickSize(0));

	// Remove axis line
	yAxis.select(".domain").remove();

	wrapAxisLabel(yAxis.selectAll(".tick text"));
	// yAxis.selectAll(".tick text").attr("dy", 0);

	function resize() {
		const padding = 40;
		const width = appContainer.getBoundingClientRect().width - padding;

		svg.attr("viewBox", `0 0 ${width} ${HEIGHT}`);

		const x = d3.scaleLinear().domain([0, maxCount]).range([marginLeft, width]);

		// Resize the bars
		series
			.selectAll("rect")
			.attr("x", (seg) => x(seg[0]))
			.attr("width", (seg) => x(seg[1]) - x(seg[0]));

		// Update the labels on each bar
		series
			.selectAll("text")
			.attr("x", (seg) => x((seg[0] + seg[1]) / 2))
			.attr("y", (seg, i) => y(seg.data.sport))
			.text((seg) => seg[1] - seg[0] || "");

		// Update y axis
		yAxis
			.attr("transform", `translate(${marginLeft - 3}, 0)`)
			.attr("font-size", "12px")
			.attr("font-weight", "bold");

		// Wrap the y label if width > max_width (= 100)
		wrapAxisLabel(yAxis.selectAll(".tick text"));
		yAxis.selectAll(".tick text").attr("dy", 0);
	}

	const resizeObserver = new ResizeObserver(resize);

	resizeObserver.observe(appContainer);

	explorerStore.setState({ graphObservers: [...explorerStore.get("graphObservers"), resizeObserver] });

	resize();

	return svg.node();
}
