const mongoose = require("mongoose");

const { createActivity, getActivity ,deleteActivity } = require("./controllers/activityController");
const cors = require("cors")


const dns=require("dns");
dns.setServers(["8.8.8.8","8.8.4.4"]);
const express = require("express");
const app = express();

app.use(express.json())
app.use(cors())


const mongo_url = "mongodb+srv://rithikasankar2024_db_user:OsDsKzF9y25esobQ@cluster0.jealvdo.mongodb.net/?appName=Cluster0";
mongoose.connect(mongo_url).then(() => console.log("Connected to MongoDB")).catch((err) => console.log("Unable to connect to MongoDB",err));



app.post("/create", createActivity);
app.get("/", getActivity);
app.delete("/:id", deleteActivity);


app.listen(8080, () => {
    console.log('Server Listening at port 8080');
});