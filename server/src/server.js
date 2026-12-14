

import express from "express";
import dotenv from "dotenv";
import path from "path";

import authRoutes from "./routes/auth.route.js"
import messageRoutes from "./routes/message.route.js"

import { connectDB } from "./lib/db.js";

dotenv.config();

const app = express();
const __dirname = path.resolve(); 

const PORT = process.env.PORT || 3000

app.use(express.json());// reqiure body


app.use("/api/auth", authRoutes);
app.use("/api/messages", messageRoutes);


// make ready to deplo
if(process.env.NODE_ENV == "production"){
    app.use(express.static(path.join(__dirname, "../client/dist")))

    app.get("*", (_, res) => {
        res.sendFile(path.join(__dirname, "../client/dist", "index.html"));
    });
}


app.listen(PORT, () => {
    console.log("Server ruuning or Port : " + PORT)
    connectDB();
});
// app.listen(PORT, () => console.log ("Server running on Posrt : " + PORT));

