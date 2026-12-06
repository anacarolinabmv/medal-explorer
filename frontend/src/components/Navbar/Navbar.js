import "./navbar.css";
import { globalStore } from "../../store";

export function Navbar() {
	const template = document.createElement("template");

	template.innerHTML = `	
		<img src="../svg/olympic-rings.svg" alt="" id='olympic-rings-svg'/>
        <button class="btn" data-view="map"><a>World Map</a></button>
        <button class="btn" data-view="explorer"><a>Country Explorer</a></button>
        <button class="btn" data-view="predict"><a>Predict Medals</a></button>
    `;

	const navbarButtons = template.content.querySelectorAll("button");

	// Add active class to Navbar view button
	[...navbarButtons].filter((btn) => btn.dataset.view == globalStore.get("activeView"))[0].classList.add("btn-active");

	return template.content;
}
