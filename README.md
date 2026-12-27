# Study Tracker App

A clean, interactive Study Tracker web application built with HTML, CSS, and JavaScript (`fetch()` API). It supports full CRUD (Create, Read, Update, Delete) operations backed by a local REST API using `json-server`.

## Features

- **Add Study Tasks (`POST`):** Log new entries with a Name, Subject, and Progress Status without page reloads.
- **View All Records (`GET`):** Dynamically renders all saved study items into a clean, zebra-striped table.
- **Update Entries (`PUT` / `PATCH`):** Modify existing task details or progress statuses by ID.
- **Delete Records (`DELETE`):** Permanently remove completed or unwanted entries from the database.
- **Mode Toggle UI:** Switch smoothly between **ADD**, **UPDATE**, and **DELETE** modes.

## Screen-shots
<img width="1720" height="779" alt="image" src="https://github.com/user-attachments/assets/c6bbe922-0647-45eb-807e-1ca51b047f5d" />



## Tech Stack

- **Frontend:** HTML5, CSS3, Vanilla JavaScript (`async/await` & `fetch()` API)
- **Backend / Mock Database:** Node.js & `json-server` (`db.json`)

## Project Structure

```text
APIS 2/
├── index.html      # Main UI layout (header, mode buttons, form, table)
├── style.css       # Card styling, pill buttons, and alternating row colors
├── script.js       # Fetch API logic for GET, POST, PUT/PATCH, and DELETE
├── db.json         # Local JSON database storage
└── README.md       # Project documentation
```

## Setup & Installation

### 1. Prerequisites
Make sure you have [Node.js](https://nodejs.org) installed on your computer.

### 2. Initialize the Local Database
Open your terminal inside the project folder (`APIS 2`) and create `db.json`:

```bash
echo {"items": []} > db.json
```

### 3. Start the JSON Server
Run the local REST API server:

```bash
npx json-server db.json
```

Your API endpoint will be live at:
```text
http://localhost:3000/items
```

### 4. Launch the App
Open `index.html` in your browser (or use the **Live Server** extension in VS Code) while keeping the `json-server` terminal running.

## API Endpoints Used

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/items` | Fetch all study tracker entries |
| `POST` | `/items` | Create a new study entry |
| `PUT` / `PATCH` | `/items/:id` | Update an existing entry by ID |
| `DELETE` | `/items/:id` | Delete an entry by ID |
