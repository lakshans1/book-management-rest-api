import express from "express";
import { createBook, deleteBook, getbooks , getbooksById, patchBook, updateBook} from "../controllers/bookcontroller.js";

const router = express.Router();

router.get("/",getbooks);
router.get("/:id",getbooksById);
router.post("/",createBook);
router.put("/:id",updateBook);
router.patch("/:id",patchBook);
router.delete("/:id",deleteBook);

export default router;