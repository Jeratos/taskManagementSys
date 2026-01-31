import pg from "pg";

let con = new pg.Client({
    user: "postgres",
    host: "localhost",
    database: "taskmanage",
    password: "secret",
    port: 5432,
});



export default con;

