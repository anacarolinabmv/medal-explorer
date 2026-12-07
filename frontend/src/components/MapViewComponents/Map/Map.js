import * as d3 from "d3";
import { globalStore } from "../../../store";
import { mapStore } from "../../../views/map/mapStore";
import "./map.css";
import "../../../style.css";

const STYLES = getComputedStyle(document.documentElement);

const COLORS = {
	"light-green": STYLES.getPropertyValue("--light-green"),
	"green-1": STYLES.getPropertyValue("--green-1"),
	"green-2": STYLES.getPropertyValue("--green-2"),
	"green-3": STYLES.getPropertyValue("--green-3"),
	"dark-green": STYLES.getPropertyValue("--dark-green"),
};

function colorScale() {
	return d3
		.scaleThreshold()
		.domain([6, 21, 51, 100])
		.range([COLORS["light-green"], COLORS["green-1"], COLORS["green-2"], COLORS["green-3"], COLORS["dark-green"]]);
}

let resizeObserver;

export async function Map() {
	resizeObserver?.disconnect();

	if (!("world" in mapStore.getState())) {
		mapStore.setState({ world: await d3.json("/data/world_countries.json") });
	}

	const world = mapStore.get("world");
	const projection = d3.geoNaturalEarth1();
	const path = d3.geoPath().projection(projection);

	const mapView = globalStore.get("views")?.map;

	const mapContainer = mapView.querySelector("#map-container");

	const svg = d3.create("svg").attr("id", "svg-map");
	const group = svg.append("g");

	const countries = group
		.selectAll("path")
		.data(world.features)
		.join("path")
		.attr("data-name", (d) => d.properties.name)
		.attr("fill", (d) => {
			const countryName = d.properties.name;
			const countryData = mapStore.get("groupedData");

			if (!countryData.map((c) => c.team_country).includes(countryName)) {
				return "#ddd";
			}

			return colorScale()(
				countryData
					.filter((dd) => countryName == dd.team_country)
					.reduce((acc, val) => {
						acc += +val.gold_count + val.silver_count + val.bronze_count;
						return acc;
					}, 0),
			);
		});

	// Event handlers
	const tooltip = mapView.querySelector("#tooltip");

	countries
		.on("mouseenter", (e, d) => {
			tooltip.classList.remove("hidden");
			tooltip.innerHTML = d.properties.name;
		})
		.on("mousemove", (e) => {
			const posX = e.x;
			const posY = e.y;

			tooltip.style.left = posX + "px";
			tooltip.style.top = posY + "px";
		})
		.on("mouseleave", (e) => {
			tooltip.innerHTML = "";
			tooltip.classList.add("hidden");
		})
		.on("click", (e, d) => {
			const countryName = d.properties.name;
			console.log(d);

			globalStore.setState({ selectedCountry: countryName });

			e.currentTarget.dispatchEvent(new CustomEvent("map:click", { detail: countryName, bubbles: true }));
		});

	function resize() {
		projection.fitExtent(
			[
				[0, 0],
				[mapContainer.clientWidth, mapContainer.clientHeight],
			],
			world,
		);

		countries.attr("d", path);
	}

	resizeObserver = new ResizeObserver(resize);
	resizeObserver.observe(mapContainer);

	return svg.node();
}
