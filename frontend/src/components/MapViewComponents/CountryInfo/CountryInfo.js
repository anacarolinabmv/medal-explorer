import { globalStore } from "../../../store";
import { mapStore } from "../../../views/map/mapStore";
import "./countryInfo.css";

export function CountryInfo() {
	const countryName = globalStore.get("selectedCountry");
	const countryData = globalStore.get("countryData").filter((d) => d.name == countryName)[0];
	const olympicData = mapStore.get("groupedData").filter((d) => d.team_country == countryName)[0];

	const total = olympicData?.gold_count + olympicData?.silver_count + olympicData?.bronze_count;

	const template = document.createElement("template");

	template.innerHTML = `
		<div class="country-flag">
			<img src="${countryData?.flag}" />
			<h2>${countryName}</h2>
		</div>

		<div class="medal-count pt-[10px]">
			<div class="flex flex-col">
				<p class="p-sm">Total medals</p>
				<h2>${total === 0 ? 0 : total || "-"}</h2>
			</div>

			${[
				["gold", olympicData?.gold_count],
				["silver", olympicData?.silver_count],
				["bronze", olympicData?.bronze_count],
			]
				.map(
					([medal, count]) =>
						`			
					<div class="flex flex-col items-center justify-center">
						<p class="p-sm">${medal.charAt(0).toUpperCase() + medal.slice(1)}</p>
						<div class="flex gap-[2px]">
							<img height="20px" width="20px" src="../svg/${medal}-medal.svg" alt="" />
							<p>${count === 0 ? 0 : count || "-"}</p>
						</div>
					</div>`,
				)
				.join("")}
	`;

	return template.content;
}
