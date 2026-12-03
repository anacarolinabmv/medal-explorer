import "./dropdown.css";
import { globalStore } from "../../../store";
import { mapStore } from "../../../views/map/mapStore";

export function Dropdown() {
	const olympicData = globalStore.get("olympicData");

	const uniqueYears = [...new Set(olympicData.map((d) => +d.year))].toSorted((a, b) => b - a);
	const uniqueSports = [...new Set(olympicData.map((d) => d.sport))].toSorted();

	const template = document.createElement("template");

	template.innerHTML = `
		<select class="dropdown-games" data-filter="season">
			<option value="">All seasons</option>
			<option value="Summer">Summer Games</option>
			<option value="Winter">Winter Games</option>
		</select>

		<select class="dropdown-years" data-filter="year">
			<option value="">All years</option>
        	${uniqueYears && uniqueYears.map((year) => `<option value="${year}">${year}</option>`).join("")}
		</select>

		<select class="dropdown-sports" data-filter="sport">
			<option value="">All sports</option>
			${uniqueSports && uniqueSports.map((sport) => `<option value="${sport}">${sport}</option>`).join("")}
		</select>

		<select class="dropdown-sex" data-filter="sex">
			<option value="">All genders</option>
			<option value="M">M</option>
			<option value="F">F</option>
		</select>`;

	const filters = mapStore.get("filters");

	filters &&
		Object.entries(filters).forEach(([key, value]) => {
			if (!value) return;
			const selectElement = template.content.querySelector(`[data-filter='${key}']`);
			selectElement.value = value;
		});

	return template.content;
}
