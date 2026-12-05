import "./explorerView.css";
import { globalStore } from "../../store";
import { explorerStore } from "./explorerStore";

import { getMedalsByAge, getMedalsBySport, getMedalsByYear, getMedalsBySex, getMedalsByCountryByYear } from "../../api";

import { SportsGraph } from "../../components/ExplorerViewComponents/SportsGraph/SportsGraph";
import { AgeBarGraph } from "../../components/ExplorerViewComponents/AgeGraph/AgeGraph";
import { SexGraph } from "../../components/ExplorerViewComponents/SexGraph/SexGraph";
import { YearsGraph } from "../../components/ExplorerViewComponents/YearsGraph/YearsGraph";

import { Header } from "../../components/ExplorerViewComponents/Header/ExplorerHeader";
import { mountComponent } from "../../utils";

class ExplorerCache {
	constructor(cache) {
		this.cache = {};
	}

	keys() {
		return Object.keys(this.cache);
	}

	setCache(update) {
		this.cache = { ...this.cache, ...update };
	}

	get(key) {
		return { ...this.cache[key] };
	}

	getCache() {
		return { ...this.cache };
	}
}

let explorerChangeController = null;

export async function ExplorerView() {
	explorerChangeController?.abort();
	explorerChangeController = new AbortController();

	const cache = new ExplorerCache();

	const explorerView = globalStore.get("views")?.explorer;

	const selectedCountry = globalStore.get("selectedCountry");

	explorerStore.get("graphObservers")?.forEach((obs) => obs.disconnect());
	explorerStore.setState({ graphObservers: [] });

	const [medalsBySport, medalsByAge, medalsByCountryByYear, medalsBySex, medalsByYear] = await Promise.all([
		getMedalsBySport({ country: selectedCountry }),
		getMedalsByAge({ country: selectedCountry }),
		getMedalsByCountryByYear({ country: selectedCountry }),
		getMedalsBySex({ country: selectedCountry }),
		getMedalsByYear({ country: selectedCountry }),
	]);

	cache.setCache({
		all: {
			medalsBySport,
			medalsByAge,
			medalsByCountryByYear,
			medalsBySex,
			medalsByYear,
		},
	});

	explorerStore.setState({
		selectedYear: "",
		medalsBySport,
		medalsByAge,
		medalsByCountryByYear,
		medalsBySex,
		medalsByYear,
	});

	// Render Header
	const headerContainer = explorerView.querySelector("#header-container");
	mountComponent(headerContainer, Header);

	// Render Sports Bar Graph
	const sportsContainerSVG = explorerView.querySelector("#sports-graph .svg-container");
	mountComponent(sportsContainerSVG, SportsGraph);

	//Render Age Bar Graph
	const ageContainerSVG = explorerView.querySelector("#age-graph .svg-container ");
	mountComponent(ageContainerSVG, AgeBarGraph);

	// Render Sex pie Graph
	const sexContainerSVG = explorerView.querySelector("#sex-graph .svg-container ");
	mountComponent(sexContainerSVG, SexGraph);

	// Render Years pie Graph
	const yearsContainerSVG = explorerView.querySelector("#years-graph .svg-container ");
	mountComponent(yearsContainerSVG, YearsGraph);
	//===================================================//
	//                 Event Handlers
	//===================================================//

	headerContainer.addEventListener(
		"change",
		async (e) => {
			const selectedYear = e.target.closest("select").value;
			const selectedCountry = globalStore.get("selectedCountry");

			if (!cache.keys().includes(selectedYear)) {
				const [medalsBySport, medalsByAge, medalsBySex, medalsByYear] = await Promise.all([
					getMedalsBySport({ country: selectedCountry, year: selectedYear }),
					getMedalsByAge({ country: selectedCountry, year: selectedYear }),
					getMedalsBySex({ country: selectedCountry, year: selectedYear }),
					getMedalsByYear({ country: selectedCountry, year: selectedYear }),
				]);

				cache.setCache({
					[selectedYear]: {
						medalsBySport,
						medalsByAge,
						medalsBySex,
						medalsByYear,
					},
				});
			}

			explorerStore.setState({
				selectedYear: selectedYear,
				medalsByCountryByYear,
				...cache.get(selectedYear),
			});

			explorerStore.get("graphObservers")?.forEach((obs) => obs.disconnect());
			explorerStore.setState({ graphObservers: [] });

			mountComponent(headerContainer, Header);

			mountComponent(sportsContainerSVG, SportsGraph);

			mountComponent(ageContainerSVG, AgeBarGraph);

			mountComponent(sexContainerSVG, SexGraph);
		},
		{ signal: explorerChangeController.signal },
	);

	return explorerView;
}
