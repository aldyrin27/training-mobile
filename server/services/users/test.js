const { MongoClient } = require("mongodb");
// Replace the uri string with your MongoDB deployment's connection string.
const uri = "mongodb+srv://aldyrin27:4fe9fHdEG3uqRhmj@cluster0.4jtyagz.mongodb.net/?retryWrites=true&w=majority";

const client = new MongoClient(uri);
async function run() {
  try {

    // Get the database and collection on which to run the operation
    const database = client.db("ph3_ch2");
    const movies = database.collection("users");
    const movie = await movies.find({}).toArray();
    // Print the document returned by findOne()
    console.log(movie, "<---");
  } finally {
    await client.close();
  }
}
run().catch(console.dir);