const mongoose = require('mongoose');
const initdata = require('./data.js');

const Listing = require('../models/listing.js');

const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

main()
  .then(() => {
    console.log("Connection succesful");
  })
  .catch((err) => console.log(err));
async function main() {
  await mongoose.connect(MONGO_URL);
}

const initDB = async () => {
  initdata.data = initdata.data.map((obj) => ({ ...obj, owner: "697314c13a9e0de17c5767e4" }))
  await Listing.insertMany(initdata.data);
  console.log("Data was initialized");
}

initDB();