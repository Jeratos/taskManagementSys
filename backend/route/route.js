import express from "express";
import { register , login, postTask, getTask, deleteTask,updateTask} from "../module/route-module.js";
let router = express.Router();

router.get("/", (req, res) => {
    res.send("Hello World!");
});

router.route("/register").post(register);
router.route("/login").post(login);
router.route("/postTask").post(postTask);
router.route("/getTask").get(getTask);
router.route("/deleteTask").delete(deleteTask);
router.route("/updateTask").put(updateTask);

export default router;