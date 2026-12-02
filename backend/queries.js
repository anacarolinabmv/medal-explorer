import db from "./db.js";

export function filterDB(filters) {
	let query = `
		WITH cte_medals AS(
			SELECT DISTINCT
				team_country,
				year,
				season,
				sport,
				event,
				sex,
				medal
			FROM olympic_data
			WHERE medal IS NOT NULL
		)
			
		SELECT 
			team_country,
			SUM(CASE WHEN medal = 'Gold' THEN 1 ELSE 0 END) AS gold_count,
			SUM(CASE WHEN medal = 'Silver' THEN 1 ELSE 0 END) AS silver_count,
			SUM(CASE WHEN medal = 'Bronze' THEN 1 ELSE 0 END) AS bronze_count
		FROM 
			cte_medals
		 ${
				Object.values(filters).some((v) => v.length > 0) ?
					` WHERE ${Object.entries(filters)
						.filter(([f, v]) => v.length > 0)
						.map(([k, v]) => v && `${k}='${v}'`)
						.join(" AND ")}`
				:	""
			}
				
		GROUP BY
			team_country
		ORDER BY 
			gold_count DESC,
			silver_count DESC,
			bronze_count DESC;
			`;

	return db.prepare(query).all();
}

export function aggregateBySport(filters) {
	console.log(filters);
	let query = `
		WITH cte AS(
			SELECT DISTINCT
				team_country,
				year,
				season,
				sport,
				event, 
				sex,
				medal
			FROM 
				olympic_data
			WHERE
				medal IS NOT NULL
				AND team_country = '${filters.country}'
				${filters.year ? `AND year = ${filters.year}` : ""}
		)

		SELECT 
			sport, 
			SUM(CASE WHEN medal = 'Gold' THEN 1 ELSE 0 END) AS gold_count,
			SUM(CASE WHEN medal = 'Silver' THEN 1 ELSE 0 END) AS silver_count,
			SUM(CASE WHEN medal = 'Bronze' THEN 1 ELSE 0 END) AS bronze_count
		FROM 
			cte	
		GROUP BY 
			sport
		ORDER BY 
			gold_count DESC,
			silver_count DESC,
			bronze_count DESC;
	`;
	return db.prepare(query).all();
}

export function aggregateByCountryByYear(filters) {
	let query = `
		WITH cte AS(
			SELECT DISTINCT
				team_country,
				year,
				season,
				sport,
				event, 
				sex,
				medal
			FROM 
				olympic_data
			WHERE
				medal IS NOT NULL
				AND team_country = '${filters.country}'
				${filters.year ? `AND year = ${filters.year}` : ""}
		)

		SELECT 
			SUM(CASE WHEN medal = 'Gold' THEN 1 ELSE 0 END) AS gold_count,
			SUM(CASE WHEN medal = 'Silver' THEN 1 ELSE 0 END) AS silver_count,
			SUM(CASE WHEN medal = 'Bronze' THEN 1 ELSE 0 END) AS bronze_count
		FROM 
			cte
		
	`;

	return db.prepare(query).all();
}

export function aggregateByAge(filters) {
	let query = `
		SELECT
			team_country,
			CAST(age AS INT) AS age,
			year, 
			SUM(CASE WHEN medal = 'Gold' THEN 1 ELSE 0 END) AS gold_count,
			SUM(CASE WHEN medal = 'Silver' THEN 1 ELSE 0 END) AS silver_count,
			SUM(CASE WHEN medal = 'Bronze' THEN 1 ELSE 0 END) AS bronze_count
		FROM olympic_data
		WHERE medal IS NOT NULL
		AND team_country = '${filters.country}'
		 ${filters.year ? `AND year=${filters.year}` : ""}
		GROUP BY 
			age
		ORDER BY 
			age,
			gold_count DESC,
			silver_count DESC,
			bronze_count DESC;
	`;

	return db.prepare(query).all();
}

export function aggregateBySex(filters) {
	let query = `
		WITH cte AS(
			SELECT DISTINCT
				team_country,
				year,
				season,
				sport,
				event, 
				sex,
				medal
			FROM 
				olympic_data
			WHERE
				medal IS NOT NULL
				AND team_country = '${filters.country}'
				${filters.year ? `AND year = ${filters.year}` : ""}
		)

		SELECT 
			sex, 
			SUM(CASE WHEN medal = 'Gold' THEN 1 ELSE 0 END) AS gold_count,
			SUM(CASE WHEN medal = 'Silver' THEN 1 ELSE 0 END) AS silver_count,
			SUM(CASE WHEN medal = 'Bronze' THEN 1 ELSE 0 END) AS bronze_count
		FROM 
			cte
		GROUP BY 
			sex
		ORDER BY 
			gold_count DESC,
			silver_count DESC,
			bronze_count DESC;
	`;

	return db.prepare(query).all();
}

export function aggregateByYear(filters) {
	let query = `
		WITH cte AS(
			SELECT DISTINCT
				team_country,
				year,
				season,
				sport,
				event, 
				sex,
				medal
			FROM 
				olympic_data
			WHERE
				medal IS NOT NULL
				AND team_country = '${filters.country}'
		)

		SELECT 
			year, 
			SUM(CASE WHEN medal = 'Gold' THEN 1 ELSE 0 END) AS gold_count,
			SUM(CASE WHEN medal = 'Silver' THEN 1 ELSE 0 END) AS silver_count,
			SUM(CASE WHEN medal = 'Bronze' THEN 1 ELSE 0 END) AS bronze_count
		FROM 
			cte
		GROUP BY 
			year
	`;

	console.log(query);

	return db.prepare(query).all();
}
