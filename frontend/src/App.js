import { globalStore } from "./store";

import { mountComponent } from "./utils.js";

import { explorerView } from "./views/explorer/ExplorerView.js";
import { MapView } from "./views/map/MapView.js";
import { predictView } from "./views/predict/PredictView.js";

import { Loader } from "./components/Loader/Loader.js";
import { Navbar } from "./components/Navbar/Navbar.js";

const VIEWS = {
	explorer: explorerView,
	predict: predictView,
	map: MapView,
};

export async function App() {
	const appContainer = document.querySelector("#app-container");
	const viewContainer = appContainer.querySelector("#view-container");
	const navbar = appContainer.querySelector("#navbar");

	// Mount Navbar
	mountComponent(navbar, Navbar);

	// Mount active view
	mountComponent(viewContainer, VIEWS[globalStore.get("activeView")]);

	//=====================================//
	//            EVENT HANDLERS
	//=====================================//

	navbar.addEventListener("click", (e) => {
		const btnClicked = e.target.closest("button");
		const selectedView = btnClicked?.dataset.view;
		const currentView = globalStore.get("selectedView");

		if (!btnClicked || selectedView === currentView) return;

		[...navbar.children].forEach((btn) => btn.classList.remove("btn-active"));

		btnClicked.classList.add("btn-active");

		globalStore.setState({
			activeView: btnClicked.dataset.view,
		});

		btnClicked.dispatchEvent(new CustomEvent("view:change", { bubbles: true }));
	});

	navbar.addEventListener("view:change", async () => {
		mountComponent(viewContainer, Loader);

		mountComponent(viewContainer, VIEWS[globalStore.get("activeView")]);
	});
}
