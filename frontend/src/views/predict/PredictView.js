import "./predictView.css";
import { globalStore } from "../../store";
import { mountComponent } from "../../utils";
import { Header } from "../../components/PredictViewComponents/Header/Header";

import { predictMedals } from "./predictMedals";

const resp = await fetch("../data/country_noc_mapping.json");
const country_noc_mapping = await resp.json();
const data = await fetch("/data/dashboard_model.json").then((r) => r.json());

let predictChangeController = null;

export function predictView() {
	predictChangeController?.abort();
	predictChangeController = new AbortController();

	const predictView = globalStore.get("views")?.predict;

	const gdpPerCapita = predictView.querySelector("#input-gdp");
	const populationMillions = predictView.querySelector("#input-population");
	const seasonInput = predictView.querySelector("input[type='radio']:checked");
	const delegationSize = predictView.querySelector("#range-delegation-size");
	const avgAgeInput = predictView.querySelector("#range-avg-age");
	const genderDistributionInput = predictView.querySelector("#range-gender-distribution");
	const selectedCountry = globalStore.get("selectedCountry");

	const headerContainer = predictView.querySelector(".header");
	mountComponent(headerContainer, Header);

	//Add event listeners
	const ranges = predictView.querySelectorAll("input[type='range']");
	ranges.forEach((range) => {
		const parent = range.closest("div");
		const tooltip = parent.querySelector(".tooltip");

		range.addEventListener(
			"mousedown",
			() => {
				tooltip.style.display = "block";
			},
			{ signal: predictChangeController.signal },
		);

		range.addEventListener(
			"mouseup",
			() => {
				tooltip.style.display = "none";
			},
			{ signal: predictChangeController.signal },
		);

		range.addEventListener(
			"input",
			function () {
				if (tooltip.getAttribute("class").includes("tooltip-gender-distribution")) {
					tooltip.textContent = `${100 - this.value}% M | ${this.value}% F`;
				} else {
					tooltip.textContent = this.value;
				}

				const min = this.min || 0;
				const max = this.max || 600;
				const percent = ((this.value - min) / (max - min)) * 100;

				tooltip.style.left = percent + "%";
			},
			{ signal: predictChangeController.signal },
		);
	});

	const btnPredict = predictView.querySelector(".predict");
	btnPredict.addEventListener(
		"click",
		(e) => {
			const gdpPerCapita = predictView.querySelector("#input-gdp");
			const populationMillions = predictView.querySelector("#input-population");
			const seasonInput = predictView.querySelector("input[type='radio']:checked");
			const delegationSize = predictView.querySelector("#range-delegation-size");
			const avgAgeInput = predictView.querySelector("#range-avg-age");
			const genderDistributionInput = predictView.querySelector("#range-gender-distribution");
			const selectedCountry = globalStore.get("selectedCountry");

			const params = {
				noc: country_noc_mapping[selectedCountry],
				season: seasonInput.value,
				gdpPerCapita: gdpPerCapita.value,
				populationMillions: populationMillions.value,
				delegationSize: delegationSize.value,
				averageAge: avgAgeInput.value,
				femalePercent: genderDistributionInput.value,
			};

			const modelResult = predictMedals(params, data);

			console.log(modelResult);
		},
		{ signal: predictChangeController.signal },
	);

	return predictView;
}
