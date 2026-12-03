import "../../../public/views/predict/predictView.css";
import { globalStore } from "../../store";
import { mountComponent } from "../../utils";
import { Header } from "../../components/PredictViewComponents/Header/Header";

let predictChangeController = null;

export function PredictView() {
	predictChangeController?.abort();
	predictChangeController = new AbortController();

	const predictView = globalStore.get("views")?.predict;

	const gdpInput = predictView.querySelector("#input-gdp");
	const populationInput = predictView.querySelector("#input-population");
	const hostStatusInput = predictView.querySelectorAll("input[type='radio']");

	const delegationSizeInput = predictView.querySelector("#range-delegation-size");
	const avgAgeInput = predictView.querySelector("#range-avg-age");
	const returningAthletesInput = predictView.querySelector("#range-returning-athletes");
	const genderDistributionInput = predictView.querySelector("#range-gender-distribution");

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

	return predictView;
}
