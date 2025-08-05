const { MongoClient } = require("mongodb");
const mongo_uri = "mongodb+srv://aldyrin27:4fe9fHdEG3uqRhmj@cluster0.4jtyagz.mongodb.net/?retryWrites=true&w=majority";

let db = null;

async function mongoInit() {
  try {
    const client = new MongoClient(mongo_uri);
    await client.connect();

    db = client.db("ph3_ch2");
    return db;
  } catch (error) {
    console.log(error);
    console.log("gagal konek ke server");
    return error;
  }
}

function getDb(){
    return db
}

module.exports = { mongoInit, getDb };
