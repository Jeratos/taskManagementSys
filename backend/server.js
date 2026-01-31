import express from "express";
import cors from "cors";
import route from "./route/route.js";
import con from "./DB/postgres.js";

const port= 5000
let app = express();

app.use(cors());
app.use(express.json());
app.use("/", route);

con.connect().then(() => {
    console.log("Connected to the database");
    app.listen(port, () => {
        console.log(`Server is running on port ${port} and url is http://localhost:${port}`);
    });
}).catch((err) => {
    console.log(err);
});