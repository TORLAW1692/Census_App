# Census App

A MEAN-stack application for creating, viewing, editing, and deleting household census records. Angular provides the form and record list. An Express API running on Node.js uses Mongoose to store records in MongoDB.

## Run locally

You’ll need Node.js 24, npm, and a local MongoDB instance listening on port 27017. The application uses the `CensusDB` database. The commands below use Windows PowerShell and start from the repository root in two separate terminals.

**Terminal 1 — API**

```powershell
cd node-rest-api
npm.cmd ci
node .\node-backend\index.js
```

Wait for the MongoDB connection message and for the API to listen on port 8000.

**Terminal 2 — Angular**

```powershell
cd client
npm.cmd ci
npm.cmd start
```

Open [the Census App](http://localhost:4200). The Angular development proxy forwards API requests to Express.

## Record workflow

- **Create** a record by entering the census year, census taker’s name, household size, street, city, state, and ZIP code.
- **Read** the list in this order: census year, census taker’s name, household size, state, and city.
- **Update** a record by selecting it, choosing **Edit selected**, and saving changes in the prefilled form.
- **Delete** a record by selecting it, choosing **Delete selected**, and confirming the prompt.

## Screenshots

| Operation | Evidence |
| --- | --- |
| Create | [Completed add form](Create_Census.png) |
| Read | [Record list after adding a record](Census_List.png) |
| Update | [Save confirmation and updated household size](Census_updated.webp) |
| Delete | [Delete confirmation and remaining record](Delete_Census.png) |

The screenshots use sample census records for demonstration.
