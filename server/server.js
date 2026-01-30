
import express from "express";
import cors from "cors";
import dotenv from "dotenv";

const app = express();

app.use(express.json());
app.use(cors());

// routes
app.listen(3000, function () {
    console.log("Server is listening on port 3000");
});

app.get("/", (req,res) => {
    res.send("This is the root route!");
})

app.get("/messages", function (request, response) {
    response.json({ message: "Hello, World!"});
});

app.post("/messages", function (request, response) {
    response.json({ message: "Hello, World!"});
});


