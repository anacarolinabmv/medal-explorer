export async function loadView(view) {
	const response = await fetch(`/static-views/${view}/${view}View.html`);

	const template = document.createElement("template");
	template.innerHTML = await response.text();

	return template.content.firstElementChild;
}

export function mountComponent(container, component) {
	if (!container || !component) return;

	Promise.resolve(component()).then((comp) => container.replaceChildren(comp));
}
