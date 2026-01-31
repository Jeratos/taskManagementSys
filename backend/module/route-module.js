import con from "../DB/postgres.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";


const secret = "secret";

export async function register(req, res) {
try {
    const { email, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    const query = `INSERT INTO users (email, password) VALUES ($1, $2)`;
    const values = [email, hashedPassword];
    await con.query(query, values);
    res.status(201).json({ message: "User registered successfully", success: true });
} catch (error) {
    console.log(error);
    res.status(500).json({ message: error.message });
}
}


export async function login(req, res) {
    try {
        const { email, password } = req.body;
        const query = `SELECT * FROM users WHERE email = $1`;
        const values = [email];
        const result = await con.query(query, values);
        if (result.rows.length === 0) {
            return res.status(401).json({ message: "Invalid email or password" });
        }
        const user = result.rows[0];
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(401).json({ message: "Invalid email or password" });
        }
        const token = jwt.sign({ email: user.email, id: user.id }, secret, { expiresIn: "1h" });
        res.status(200).json({ message: "Login successful", token });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: error.message });
    }
}


export async function postTask(req, res) {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader)
      return res.status(401).json({ message: "Token missing" });

    // remove "Bearer "
    const token = authHeader.split(" ")[1];

    // verify token
    const user = jwt.verify(token, secret);

    const { title, description } = req.body;

    const query = `
      INSERT INTO tasks (title, description, user_id)
      VALUES ($1, $2, $3)`;

    const values = [title, description, user.id];

    const result = await con.query(query, values);

    res.status(201).json({
      message: "Task created successfully",
      success: true,
      task: result.rows[0]
    });

  } catch (error) {
    console.log(error);
    res.status(401).json({ message: "Invalid token or server error" });
  }
}

export async function getTask(req, res) {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader)
            return res.status(401).json({ message: "Token missing" });

        // remove "Bearer "
        const token = authHeader.split(" ")[1];

        // verify token
        const user = jwt.verify(token, secret);

        const query = `SELECT * FROM tasks WHERE user_id = $1`;
        const values = [user.id];
        const result = await con.query(query, values);
        res.status(200).json({
            message: "Tasks retrieved successfully",
            success: true,
            tasks: result.rows
        });
    } catch (error) {
        console.log(error);
        res.status(401).json({ message: "Invalid token or server error" });
    }
}


export async function deleteTask(req, res) {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader)
            return res.status(401).json({ message: "Token missing" });

        // remove "Bearer "
        const token = authHeader.split(" ")[1];

        // verify token
        const user = jwt.verify(token, secret);

        const {id,deleteTask} = req.query; 
            if(deleteTask=="1"){
            const query = `DELETE FROM tasks WHERE id = $1 AND user_id = $2`;
            const values = [id,user.id];
            const result = await con.query(query, values);
            res.status(200).json({
            message: "Task deleted successfully",
            success: true,
            task: result.rows[0]
        });        
            }else if(deleteTask=="all"){
                const query = `DELETE FROM tasks WHERE user_id = $1`;
                const values = [user.id];
                const result = await con.query(query, values);
                res.status(200).json({
                message: "All tasks deleted successfully",
                success: true,
                task: result.rows[0]
            });        
            }            

    } catch (error) {
        console.log(error);
        res.status(401).json({ message: "Invalid token or server error" });
    }
}

export async function updateTask(req, res) {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader)
            return res.status(401).json({ message: "Token missing" });

        // remove "Bearer "
        const token = authHeader.split(" ")[1];

        // verify token
        const user = jwt.verify(token, secret);

        const {id,title,description} = req.body; 
        const query = `UPDATE tasks SET title = $1, description = $2 WHERE id = $3 AND user_id = $4`;
        const values = [title,description,id,user.id];
        const result = await con.query(query, values);
        res.status(200).json({
            message: "Task updated successfully",
            success: true,
            task: result.rows[0]
        });        
    } catch (error) {
        console.log(error);
        res.status(401).json({ message: "Invalid token or server error" });
    }
}
