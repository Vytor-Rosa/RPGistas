import express from "express";
import router from "/router.js";
const app = express();

app.use(express.json());
app.use('/api', router);

app.get("/", (req, res) => {
    res.send("RPGistas - Home");
})

app.listen(3000, () => {console.log("localhost:3000")});