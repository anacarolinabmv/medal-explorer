import "./mapView.css";

import { filterDB } from "../../api";
import { globalStore } from "../../store";
import { mapStore } from "./mapStore";

import { mountComponent } from "../../utils";

import { Dropdown } from "../../components/MapViewComponents/Dropdown/Dropdown";
import { Legend } from "../../components/MapViewComponents/Legend/Legend";
import { CountryList } from "../../components/MapViewComponents/CountriesList/CountriesList";
import { CountryInfo } from "../../components/MapViewComponents/CountryInfo/CountryInfo";
import { renderMap } from "../../components/MapViewComponents/Map/Map";

let mapChangeController = null;

export async function MapView() {
	mapChangeController?.abort();
	mapChangeController = new AbortController();

	mapStore.setState({
		groupedData: await filterDB(mapStore.get("filters")),
	});

	const mapView = globalStore.get("views")?.map;

	// Render the dropdown
	const dropdownContainer = mapView.querySelector("#dropdown");
	mountComponent(dropdownContainer, Dropdown);

	//Render map
	const mapContainer = mapView.querySelector("#map-container");
	mountComponent(mapContainer, renderMap);

	// Render legend
	const legendContainer = mapView.querySelector("#legend-container");
	mountComponent(legendContainer, Legend);

	// Render medals list
	const countryListContainer = mapView.querySelector(".medal-info-container ul");
	mountComponent(countryListContainer, CountryList);

	// Render Country info
	const countryInfoContainer = mapView.querySelector(".country-info-container");
	mountComponent(countryInfoContainer, CountryInfo);

	//===================================================//
	//                 Event Handlers
	//===================================================//

	mapView.addEventListener("map:click", () => {
		mountComponent(countryInfoContainer, CountryInfo);
	});

	mapView.addEventListener(
		"change",
		async () => {
			const selectElements = dropdownContainer.querySelectorAll("select");
			const filters = Object.fromEntries([...selectElements].map((element) => [element.dataset.filter, element.value]));

			mapStore.setState({ filters: filters });
			mapStore.setState({ groupedData: await filterDB(filters) });

			mountComponent(mapContainer, renderMap);
			mountComponent(countryInfoContainer, CountryInfo);
			mountComponent(countryListContainer, CountryList);
		},
		{ signal: mapChangeController.signal },
	);

	return mapView;
}
