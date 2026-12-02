import express from "express";
import dotenv from "dotenv";
import bookRoutes from "./routes/bookRoutes.js"

dotenv.config();

const app = express();
app.use(express.json());
const PORT = process.env.PORT || 5000;

app.use("/api/books",bookRoutes);
app.use("/api/books/:id",bookRoutes);

app.listen(PORT,()=> {
    console.log(`Server is Runing on Port ${PORT}`);
})
