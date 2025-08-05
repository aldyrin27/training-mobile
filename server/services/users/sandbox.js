const { MongoClient } = require("mongodb");

const mongo_uri = "mongodb://127.0.0.1:27017";

const client = new MongoClient(mongo_uri)

async function run(  ){
    try {
        await client.connect();
        const db = await client.db("ph3_ch2")
        const User = await db.collection("users")

        await User.insertOne({username : "aldy", email : "aldy@mail.com", password : "123", role : "admin", phoneNumber : "12345", address : "jakarta"})
        const users = await User.find().toArray()

        console.log(users)
    } catch (error) {
        console.log(error)
    } finally {
        await client.close()
    }
}

run()