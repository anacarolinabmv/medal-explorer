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
			const selectedCountry = globalStore.get("selectedCountry");
			const gdpPerCapita = predictView.querySelector("#input-gdp");
			const populationMillions = predictView.querySelector("#input-population");
			const seasonInput = predictView.querySelector("input[type='radio']:checked");
			const delegationSize = predictView.querySelector("#range-delegation-size");
			const avgAgeInput = predictView.querySelector("#range-avg-age");
			const genderDistributionInput = predictView.querySelector("#range-gender-distribution");

			const countryBaseline = data.defaults[seasonInput.value][country_noc_mapping[selectedCountry]];

			const sportShares = countryBaseline.sportShares;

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

			const prediction = modelResult.prediction;
			const lowerRangePrediction = modelResult.range[0];
			const upperRangePrediction = modelResult.range[1];

			const rangePredictionBySports = Object.entries(sportShares)
				.map(([k, v]) => [k, [v * lowerRangePrediction, v * prediction, v * upperRangePrediction]])
				.sort((a, b) => b[1][1] - a[1][1])
				.slice(0, 5);

			console.log(rangePredictionBySports);
			const html = rangePredictionBySports
				.map((a) => {
					const sport = a[0];
					const [lower, pred, upper] = a[1];
					return `
					<div class="row">
						<p>${sport}</p>
						<div class="interval">
							<div class="scenario" style="--start: ${lower * 4}%; --end: ${upper * 4}%; --point: ${pred * 4}%">
							<div class="point"></div>
							<div class="mid">${Math.round(pred)}</div>

							
						</div>
					
						</div>
					</div>
					`;
				})
				.join("");

			const sportContainer = predictView.querySelector(".predictions-sport");

			sportContainer.innerHTML = html;

			const h1 = predictView.querySelector(".predictions h1");
			h1.textContent = `${Math.round(prediction, 2)} medals`;
			const intervalP = predictView.querySelector(".predictions p");
			intervalP.textContent = `Interval: [${modelResult.range[0]}, ${modelResult.range[1]}]`;
		},
		{ signal: predictChangeController.signal },
	);

	return predictView;
}
