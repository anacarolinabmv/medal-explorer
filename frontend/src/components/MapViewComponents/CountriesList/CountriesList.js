import "./countriesList.css";
import { globalStore } from "../../../store";
import { mapStore } from "../../../views/map/mapStore";
import { NoData } from "../../NoData/NoData";

export function CountryList() {
	const template = document.createElement("template");

	const data = mapStore.get("groupedData");
	if (data.length === 0) return NoData();

	const listItems = mapStore
		.get("groupedData")
		.slice(0, 10)
		.map((gd) => {
			const flag = globalStore.get("countryData").filter((d) => d.name == gd.team_country);

			return `
            <li>
                <img src="${flag[0]?.flag}" />
                <span>${gd.team_country}</span>
                <p>${gd.gold_count}</p>
                <p>${gd.silver_count}</p>
                <p>${gd.bronze_count}</p>
            </li>
        `;
		});

	template.innerHTML = listItems.join("");
	return template.content;
}
