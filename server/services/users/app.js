const express = require("express");
const app = express();
const cors = require("cors");
const Controller = require("./controller");
const PORT = Number(process.env.PORT) || 4001
const { mongoInit } = require('./config/mongo')

app.use(cors());
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.get("/users", Controller.handleShowUser);
app.get("/users/:id", Controller.handleShowUserId);
app.post("/users", Controller.handleCreateUser);
app.delete("/users/:id", Controller.handleDeleteUser);

mongoInit()
    .then(() => {
        app.listen(PORT, () => {
            console.log(`Example app listening on PORT ${PORT}`);
          });
    })
    .catch((error) => {
        console.log("failed to connect to DB")
        console.log(error)
    })

