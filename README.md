# Olympic Medal Explorer

The Olympic Medal Explorer is an interactive data vizualization desgigned to let users explore and analyse Olympic medals history across countries, sports, athletes and years.

The application combines geographical vizualization, interactive charts and predictive analysis and allow users to explore medal distributions around the world, across several dimensions and explore potential future medal outcomes.

The application consists of 3 main views: **World Map**, **Country Explorer**, and **Predict Medals**

The application is available at: [Olympic Medal Explorer](https://medal-explorer.onrender.com/)

## Features

**1. World Map**
Provides an interactive overview of Olympical medal distribution across the world. Users can use four dimensions to filter the data on: Year, Season, Sport and Gender.

Main features:

- Interactive world map showing coutries colored according to their medal achievements.
- Click on a country to display its olympic medal statistics
- Filter the displayed data by:
  - Olympic season (Summer/Winter)
  - Year
  - Sport
  - Gender
- Display countries ranking based on the selected filters

**2. Country Explorer**
Provides a more detailed analysis of an individual country's Olympic performance. Users can explore medal statistics through differenrt vizualizations and investigate how a country has performed over time or for one specific year.

Main vizualizations:

- Medals by sport: A stacked by chart showing the distribution of gold, silver and bronze medals across different sports.
- Medals by age groups: A bar chart ilustrating the distribtion of individual athlhete medals across different age groups.
- Medals by sex: A pie chart ilustrating the distribution of medals between male and female athletes.
- Medals across years: A line chart comparing Summer and Olympic medals across the years

**3. Predict Medals**

## Technologies Used

**Frontend**

- HTML, CSS and JavaScript - The application's interface is built almost entirely using only the three core frontend web technologies.
- Tailwind - Used minimally to refine small UI components.
- D3.js - Interactive geographical maps and data vizualization.
- Vite - Frontend build tool and development server.

**Backend**

- SQLite - Lightweight databse used to store and manage the Olympic data. All data manipulation is performed server-side.
- node:sqlite - Node.js built SQLite module; used to interact with the SQLite database.
- Express - Node.js framework used to handle server-side functionality and API endpoints, proving a bridge between the application frontend and backend.

## Instalation

The application is hosted and live at: [Olympic Medal Explorer](https://medal-explorer.onrender.com/)

However, if you want to run the application locally, follow these instuctions:

**Prerequisites**

- Node.js
- npm (or equivalent package manager)

**Install frontend dependencies**

From the project root folder, navigate to the frontend folder

```
cd frontend
```

And install the dependencies

```
npm install
```

Run the development server from the frontend folder

```
npm run dev
```

**Install backend dependencies**

Open a **new** terminal and navigate to the project root folder, medal-explorer, and then navigate to the backend folder

```
cd backend
```

And install the dependencies

```
npm install
```

Start the backend server from the backend folder

```
npm start
```

**‼️Important‼️**

You must have two terminals running, one for each server.

**Run the application**

Once both the backend and the development servers are running, the app should be running locally on:
[http://localhost:5173/](http://localhost:5173/)

## Project Structure

```
medal-explorer/
│
├── backend/
│   ├── data/
│   |    └──olympic-data.db
│   ├── server.mjs
│   ├── db.js
│   └── queries.js
│
├── frontend/
│   ├── public/
|   |   ├── data/
|   |   ├── static-views/
|   |   |   ├── explorer/
│   |   |   ├── map/
│   |   |   └── predict/
│   |   └── svg/
|   |
|   ├── src
|   |   ├── components/
|   |   ├── views/
|   |   |   ├── explorer/
|   |   |   ├── map/
|   |   |   └── predict/
|   |   ├── api.js
|   |   ├── App.js
|   |   ├── main.js
|   |   ├── store.js
|   |   ├── utils.js
|   |   └──  style.css
|   ├── .gitignore
|   ├── index.html
|   └── vite.config.ts
└── README.md
```
