import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import * as queries from "./queries.js";

const app = express();
const port = process.env.PORT || 3000;

const __dirname = path.dirname(fileURLToPath(import.meta.url));

app.use(express.json());

app.post("/api/medals/filter", (req, res) => {
	try {
		res.json(queries.filterDB(req.body));
	} catch (error) {
		console.log(`Error querying DB: ${error}`);
	}
});

app.post("/api/medals/sport", (req, res) => {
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

app.use(express.static(path.join(__dirname, "../frontend/dist")));

app.get("/{*splat}", (req, res) => {
	res.sendFile(path.join(__dirname, "../frontend/dist/index.html"));
});

app.listen(port, () => {
	console.log(`Server listening on port localhost:${port}/`);
});
