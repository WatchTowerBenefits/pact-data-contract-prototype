const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const server = express();

server.use(cors());
server.use(bodyParser.json());
server.use(bodyParser.urlencoded({ extended: true }));
server.use((_, res, next) => {
  res.header("Content-Type", "application/json; charset=utf-8");
  next();
});

// "In memory" data store
let dataStore = require("./data/orders.js");
let opportunitiesStore = require("./data/opportunities.js");

server.get("/orders", (_, res) => {
  res.json(dataStore);
});

server.get(
  "/dashboard/my-opportunities/1/opportunity_status/desc",
  (req, res) => {
    // Check for auth token
    const authToken = req.headers["x-api-authtoken"];
    if (!authToken) {
      return res.status(401).json({ error: "Missing auth token" });
    }

    res.json(opportunitiesStore);
  }
);

module.exports = {
  server,
  dataStore,
  opportunitiesStore,
};
