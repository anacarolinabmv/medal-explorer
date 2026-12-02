import express from "express";
import * as queries from "./queries.js";

const app = express();
const port = 3000;

app.use(express.json());

app.post("/api/medals/filter", (req, res) => {
	try {
		res.json(queries.filterDB(req.body));
	} catch (error) {
		console.log(`Error querying DB: ${error}`);
	}
});

app.post("/api/medals/sport", (req, res) => {
	console.log("hello");
	console.log(queries.aggregateBySport(req.body));
	try {
		res.json(queries.aggregateBySport(req.body));
	} catch (error) {
		console.log(`Error querying DB: ${error}`);
	}
});

app.post("/api/medals/age", (req, res) => {
	try {
		res.json(queries.aggregateByAge(req.body));
	} catch (error) {
		console.log(`Error querying DB: ${error}`);
	}
});

app.post("/api/medals/sex", (req, res) => {
	try {
		res.json(queries.aggregateBySex(req.body));
	} catch (error) {
		console.log(`Error querying DB: ${error}`);
	}
});

app.post("/api/medals/year", (req, res) => {
	try {
		res.json(queries.aggregateByYear(req.body));
	} catch (error) {
		console.log(`Error querying DB: ${error}`);
	}
});

app.post("/api/medals/countryyear", (req, res) => {
	try {
		res.json(queries.aggregateByCountryByYear(req.body));
	} catch (error) {
		console.log(`Error querying DB: ${error}`);
	}
});

app.listen(port, () => {
	console.log(`Listening at http://localhost:5173`);
});
