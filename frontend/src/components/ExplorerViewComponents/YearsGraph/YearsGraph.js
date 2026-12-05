import * as d3 from "d3";
// import "./yearsGraph.css";
import { NoData } from "../../NoData/NoData";
import { explorerStore } from "../../../views/explorer/explorerStore";

const HEIGHT = 230;
// const LINE_COLOR_SUMMER = "#57cba7";
const LINE_COLOR_SUMMER = "#379b86";
const LINE_COLOR_WINTER = "#00474b";

export function YearsGraph() {
	const padding = 72;
	const data = explorerStore.get("medalsByYear");
	console.log(data);
	if (data.length === 0) return NoData();

	const appContainer = document.querySelector("#app-container");

	const summerData = data.filter((d) => d.season === "Summer").slice(-10);
	const winterData = data.filter((d) => d.season === "Winter").slice(-10);

	const countsSummer = Object.values(summerData).map((d) => {
		return {
			year: d.year,
			count: d.gold_count + d.silver_count + d.bronze_count,
		};
	});

	const countsWinter = Object.values(winterData).map((d) => {
		return {
			year: d.year,
			count: d.gold_count + d.silver_count + d.bronze_count,
		};
	});

	const years = Array(...new Set([...countsSummer.map((d) => d.year), ...countsWinter.map((d) => d.year)])).toSorted();

	const maxMedalCount = Math.max(...countsSummer.map((d) => d.count), ...countsWinter.map((d) => d.count));

	const y = d3.scaleLinear().range([HEIGHT, 0]).domain([0, maxMedalCount]);

	const svg = d3.create("svg").attr("id", "svg-years");

	const xAxis = svg.append("g").attr("class", "x-axis").attr("transform", `translate(0, ${HEIGHT})`);

	const lineWinter = svg.append("g").attr("transform", `translate(${0}, ${0})`);
	const lineSummer = svg.append("g").attr("transform", `translate(${0}, ${0})`);

	// Add summer line
	lineSummer.append("path").datum(countsSummer).attr("stroke", LINE_COLOR_SUMMER);

	// Add summer line
	lineWinter.append("path").datum(countsWinter).attr("stroke", LINE_COLOR_WINTER);

	svg.selectAll("path").attr("fill", "none").attr("stroke-width", "1.5");

	// Add label to Summer Line
	lineSummer.selectAll(".value-label").data(countsSummer).join("text").attr("class", "value-label");

	// Add label to Winter Line
	lineWinter.selectAll(".value-label").data(countsWinter).join("text").attr("class", "value-label");

	svg
		.selectAll(".value-label")
		.attr("y", (d) => y(d.count) - 5)
		.attr("text-anchor", "middle")
		.attr("font-size", "12px")
		.attr("font-weight", "bold")
		.attr("fill", "#333")
		.text((d) => d.count);

	lineSummer
		.selectAll("circle")
		.data(countsSummer)
		.join("circle")

		.attr("fill", LINE_COLOR_SUMMER);

	lineWinter
		.selectAll("circle")
		.data(countsWinter)
		.join("circle")

		.attr("fill", LINE_COLOR_WINTER);

	svg
		.selectAll("circle")
		.attr("r", 3)
		.attr("cy", (d) => y(d.count));

	// Translate the Summer line downwards
	lineSummer.attr("transform", "translate(0, 20)");

	const legendItemWidth = 80;
	const LEGEND_DATA = [
		{ label: "Summer", color: LINE_COLOR_SUMMER },
		{ label: "Winter", color: LINE_COLOR_WINTER },
	];

	// Add legend
	const legend = svg.append("g");

	const legendItem = legend
		.selectAll(".legend-item")
		.data(LEGEND_DATA)
		.enter()
		.append("g")
		.attr("class", "legend-item")
		.attr("transform", (d, i) => `translate(${i * legendItemWidth}, ${0})`);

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

	function resize() {
		const width = (appContainer.getBoundingClientRect().width - padding) / 3 - 32;
		console.log(width);

		const x = d3.scaleBand().range([0, width]).domain(years);

		xAxis.call(d3.axisBottom(x).tickSize(-HEIGHT).tickSizeOuter(0));

		lineSummer.selectAll("path").attr(
			"d",
			d3
				.line()
				.x((d) => x(d.year) + x.bandwidth() / 2)
				.y((d) => y(d.count)),
		);

		lineSummer.selectAll(".value-label").attr("x", (d) => x(d.year) + x.bandwidth() / 2);

		lineSummer.selectAll("circle").attr("cx", (d) => x(d.year) + x.bandwidth() / 2);

		// Line winter

		lineWinter.selectAll("path").attr(
			"d",
			d3
				.line()
				.x((d) => x(d.year) + x.bandwidth() / 2)
				.y((d) => y(d.count)),
		);

		lineWinter.selectAll(".value-label").attr("x", (d) => x(d.year) + x.bandwidth() / 2);
		lineWinter.selectAll("circle").attr("cx", (d) => x(d.year) + x.bandwidth() / 2);

		const xTicks = xAxis.selectAll(".tick");

		xTicks.selectAll("line ").attr("opacity", "0.5").attr("color", "#ccc");
		xTicks.selectAll("text").attr("transform", `rotate(270), translate(-14, -6)`);

		legend.attr("transform", `translate(${width / 2}, ${0})`);
	}

	const resizeObserver = new ResizeObserver(resize);
	resizeObserver.observe(appContainer);

	explorerStore.setState({ graphObservers: [...explorerStore.get("graphObservers"), resizeObserver] });

	resize();

	return svg.node();
}
