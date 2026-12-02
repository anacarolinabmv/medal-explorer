async function queryDB(endpoint, filters = {}) {
	const resp = await fetch(`api/medals/${endpoint}`, {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(filters),
	});

	if (!resp.ok) throw new Error("Failed to fetch!");

	return resp.json();
}

export const filterDB = async (filters) => {
	return await queryDB("filter", filters);
};

export const getMedalsBySex = async (filters) => {
	return await queryDB("sex", filters);
};

export const getMedalsByYear = async (filters) => {
	return await queryDB("year", filters);
};

export const getMedalsByAge = async (filters) => {
	return await queryDB("age", filters);
};

export async function getMedalsBySport(filters) {
	return await queryDB("sport", filters);
}

export async function getMedalsByCountryByYear(filters) {
	return await queryDB("countryyear", filters);
}
