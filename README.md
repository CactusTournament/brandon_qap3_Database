# Express-Mongoose CD API 🎵 

![Node.js](https://img.shields.io/badge/Node.js-18+-green?logo=node.js)  
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas%20%7C%20Local-blue?logo=mongodb)  
![License](https://img.shields.io/badge/License-Academic-lightgrey)  

## Description  
An **Express.js backend application** that uses **MongoDB via Mongoose** to manage a collection of CDs.  
The API supports **CRUD operations** and **query filtering** for titles, artists, genres, and release years.  
Sample data can be seeded into the database for testing.  

---

##  Author  
**Brandon Maloney**  

---

## Requirements  
- [Node.js](https://nodejs.org/)  
- [npm](https://www.npmjs.com/)  
- [MongoDB](https://www.mongodb.com/) (local or MongoDB Atlas)  

---

## Installation  

1. **Clone the repository**  
   ```bash
   git clone <your-repo-url>
   cd brandon_qap3_database
   ```

2. **Install dependencies**  
   ```bash
   npm install
   ```

3. **Create a `.env` file** and set your MongoDB connection string:  
   ```env
   MONGO_URI=<your-mongodb-connection-string>
   PORT=3000
   ```

4. **Seed the database (optional)**  
   ```bash
   npm run seed
   ```

---

##  Running the Server  

Start the server in development mode:  
```bash
npm run dev
```

The API will run at: [http://localhost:3000](http://localhost:3000)  

---

## API Endpoints  

### Core CRUD  
| Method | Endpoint      | Description              |
|--------|---------------|--------------------------|
| GET    | `/cds`        | Retrieve all CDs         |
| POST   | `/cds`        | Add a new CD             |
| PUT    | `/cds/:id`    | Update an existing CD    |
| DELETE | `/cds/:id`    | Delete a CD by ID        |

### Query Filters  
| Method | Endpoint                        | Description                                |
|--------|---------------------------------|--------------------------------------------|
| GET    | `/cds?fields=title`             | Retrieve only CD titles                    |
| GET    | `/cds?artist=Artist%20Name`     | Filter CDs by artist                       |
| GET    | `/cds?genre=Genre`              | Filter CDs by genre                        |
| GET    | `/cds?before=Year`              | Retrieve CDs released before a given year  |

---

## Testing  

You can test endpoints using:  
- PowerShell  
- Thunder Client  
- Postman  
- curl  

A sample PowerShell test script is provided as **`test-api.ps1`**.  

---

## Example curl Requests  

```bash
# Get all CDs
curl http://localhost:3000/cds

# Get CDs by artist
curl "http://localhost:3000/cds?artist=Linkin%20Park"

# Add a new CD
curl -X POST http://localhost:3000/cds \
-H "Content-Type: application/json" \
-d '{"title":"Test Album","artist":"Test Artist","genre":"Test Genre","year":2025}'
```

---

## License  
This project is for **academic purposes only**.  

> **Note:** This project is submitted 7 days late, and I am not expecting a grade for it.

