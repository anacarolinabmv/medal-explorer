import * as d3 from "d3";
import "./style.css";
import { globalStore } from "./store.js";
import { App } from "./App.js";
import { Loader } from "./components/Loader/Loader.js";

import { loadView } from "./utils.js";
import { mountComponent } from "./utils.js";

function loadData() {
	return Promise.all([d3.csv("/data/cleaned_olympics_data.csv"), d3.json("/data/countryData.json")]);
}

function loadViews() {
	const views = ["map", "explorer", "predict"];
	return Promise.all(views.map((view) => loadView(view)));
}

async function init() {
	const viewContainer = document.querySelector("#view-container");
	mountComponent(viewContainer, Loader);

	const [olympicData, countryData] = await loadData();

	const [mapView, explorerView, predictView] = await loadViews();

	globalStore.setState({
		olympicData: olympicData,
		countryData: countryData,
		activeView: "map",
		selectedCountry: "United States",
		views: { map: mapView, explorer: explorerView, predict: predictView },
	});

	App();
}

init();
