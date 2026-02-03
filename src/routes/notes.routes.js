const express = require("express");
const router = express.Router();

const limiter = require("../middleware/notes.middleware");
const notesController = require("../controllers/notes.controller");

router.post("/notes", limiter, notesController.createNote);
router.get("/notes", notesController.getAllNotes);
router.put("/notes/:id", notesController.updateNote);
router.get("/notes/search", notesController.searchNotes);

module.exports = router;
