import express from "express";
import { createBook, getbooks , getbooksById} from "../controllers/bookcontroller.js";

const router = express.Router();

router.get("/",getbooks);
router.get("/:id",getbooksById);
router.post("/",createBook)

export default router;