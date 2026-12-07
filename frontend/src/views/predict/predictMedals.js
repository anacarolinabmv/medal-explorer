// Load dashboard_model.json once; call predictMedals(params, data).
export function predictMedals(params, data) {
	console.log(params, params);

	const { noc, season } = params;
	const profile = data.defaults[season]?.[noc];
	if (!profile) throw new Error("Choose an available NOC and season.");

	const allowed = [
		"noc",
		"season",
		"gdpPerCapita",
		"populationMillions",
		"previousMedals",
		"delegationSize",
		"averageAge",
		"femalePercent",
		"hostStatus",
		"sportShares",
	];
	const unknown = Object.keys(params).filter((key) => !allowed.includes(key));
	if (unknown.length) throw new Error("Unsupported inputs: " + unknown.join(", "));
	const input = { ...profile.params, ...params };

	for (const key of ["gdpPerCapita", "populationMillions", "previousMedals", "delegationSize", "femalePercent"]) {
		if (input[key] === null || input[key] === "" || !Number.isFinite(Number(input[key]))) {
			throw new Error("Enter a numeric value for " + key);
		}
		input[key] = Number(input[key]);
	}
	if (
		input.gdpPerCapita <= 0 ||
		input.populationMillions <= 0 ||
		input.delegationSize <= 0 ||
		input.previousMedals < 0 ||
		input.femalePercent < 0 ||
		input.femalePercent > 100
	) {
		throw new Error("GDP, population and delegation must be positive; medals >= 0; femalePercent 0-100.");
	}
	if (input.averageAge !== null) {
		if (input.averageAge === "" || !Number.isFinite(Number(input.averageAge)) || Number(input.averageAge) <= 0) {
			throw new Error("averageAge must be positive, or null for the training median.");
		}
		input.averageAge = Number(input.averageAge);
	}
	if (typeof input.hostStatus !== "boolean") throw new Error("hostStatus must be true or false.");

	const sports = params.sportShares ?? profile.sportShares;
	if (
		!sports ||
		Object.values(sports).some((x) => typeof x !== "number" || !Number.isFinite(x) || x < 0 || x > 1) ||
		Math.abs(Object.values(sports).reduce((a, b) => a + b, 0) - 1) > 1e-6
	) {
		throw new Error("sportShares must contain numeric fractions summing to 1.");
	}

	const model = data.models[season];
	const features = {
		log_gdp: Math.log1p(input.gdpPerCapita * input.populationMillions * 1e6),
		log_population: Math.log1p(input.populationMillions * 1e6),
		prev_total_medals: input.previousMedals,
		is_host: Number(input.hostStatus),
		log_delegation_size: Math.log1p(input.delegationSize),
		prev_age_mean: input.averageAge ?? model.ageFill,
		prev_female_share: input.femalePercent / 100,
	};
	let prediction = model.intercept;
	model.features.forEach((feature, i) => {
		const value = feature.startsWith("prev_sport_") ? (sports[feature.slice(11)] ?? 0) : features[feature];
		prediction += (model.coefficients[i] * (value - model.mean[i])) / model.scale[i];
	});
	prediction = Math.max(0, prediction);
	return {
		prediction,
		range: [Math.max(0, prediction - model.error90), prediction + model.error90],
	};
}
