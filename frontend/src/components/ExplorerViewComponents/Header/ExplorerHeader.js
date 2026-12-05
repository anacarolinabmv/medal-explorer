import { explorerStore } from "../../../views/explorer/explorerStore";
import { globalStore } from "../../../store";
import "./explorer-header.css";

function populateYearsSelectElement() {
	const olympicData = globalStore.get("olympicData");
	const uniqueYears = [...new Set(olympicData.map((d) => +d.year))].toSorted((a, b) => b - a);

	return `
        <option value="">All years</option>
            ${uniqueYears && uniqueYears.map((year) => `<option value="${year}">${year}</option>`).join("")}
        `;
}

export function Header() {
	const countryName = globalStore.get("selectedCountry");
	const countryData = globalStore.get("countryData").filter((d) => d.name == countryName)[0];
	const data = explorerStore.get("medalsByCountryByYear");
	const year = explorerStore.get("selectedYear");

	const template = document.createElement("template");

	const gold_count = data[0].gold_count ?? undefined;
	const silver_count = data[0].silver_count ?? undefined;
	const bronze_count = data[0].bronze_count ?? undefined;

	const total = gold_count + silver_count + bronze_count;

	template.innerHTML = `<img src="${countryData?.flag}" alt="${countryData?.flag} flag" />
        <div>
            <h1>${countryName} ${year || ""} medals</h1>
            <div class="medals">
                <div>Total medals: <span>${total || "-"}</span></div>
                <div>
                    <img height="20px" width="20px" src="../svg/gold-medal.svg" alt="" />
                    <span>${gold_count ?? "-"}</span>
                </div>
                <div>
                    <img height="20px" width="20px" src="../svg/silver-medal.svg" alt="" />
                    <span>${silver_count ?? "-"}</span>
                </div>
                <div>
                    <img height="20px" width="20px" src="../svg/bronze-medal.svg" alt="" />
                    <span>${bronze_count ?? "-"}</span>
                </div>
            </div>
        </div>
        <select  id="explorer-select-year">${populateYearsSelectElement()}</select>`;

	const selectElement = template.content.querySelector("select");

	selectElement.value = year;

	return template.content;
}
