import { explorerStore } from "../../../views/explorer/explorerStore";
import { globalStore } from "../../../store";

import "./header.css";

export function Header() {
	const selectedCountry = globalStore.get("selectedCountry");
	const countryData = globalStore.get("countryData").filter((d) => d.name == selectedCountry)[0];

	const template = document.createElement("template");

	template.innerHTML = `
        <img src="${countryData?.flag}" alt="${countryData?.flag} flag" />
        <h1>Predict ${selectedCountry}'s next medals</h1>
          `;
	return template.content;
}
