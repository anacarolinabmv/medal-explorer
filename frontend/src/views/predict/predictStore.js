export async function country_noc_mapping() {
	const resp = await fetch("../data/country_noc_mapping.json");
	const country_noc_mapping = await resp.json();

	return country_noc_mapping;
}
