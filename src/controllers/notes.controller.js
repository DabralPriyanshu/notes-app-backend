const { cleanString, isEmpty } = require("../helpers/index");

// In-memory data storage
let notes = [];

//controller to create a note
function createNote(req, res) {
  try {
    let { title, content } = req.body;

    if (!title || !content) {
      return res.status(400).json({
        success: false,
        data: {},
        message: "Bad Request",
        err: "All fields are required",
      });
    }

    title = cleanString(title);
    content = cleanString(content);

    if (isEmpty(title) || isEmpty(content)) {
      return res.status(400).json({
        success: false,
        data: {},
        message: "Bad Request",
        err: "Title and content cannot be empty",
      });
    }

    const note = {
      id: notes.length + 1, // in-memory incremental ID
      title,
      content,
      created_at: new Date(),
      updated_at: new Date(),
    };

    notes.push(note);

    return res.status(201).json({
      success: true,
      data: note,
      message: "Note created successfully",
      err: {},
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      data: {},
      message: "Failed to create note",
      err: "Internal server error",
    });
  }
}

//controller to get all notes in updated manner

function getAllNotes(req, res) {
  try {
    const sortedNotes = [...notes].sort(
      (a, b) => new Date(b.updated_at) - new Date(a.updated_at),
    );

    return res.status(200).json({
      success: true,
      data: sortedNotes,
      message: "Notes fetched successfully",
      err: {},
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      data: {},
      message: "Failed to fetch notes",
      err: "Internal server error",
    });
  }
}
//controller to update note

function updateNote(req, res) {
  try {
    let title = req.body?.title;
    let content = req.body?.content;
    if (!title && !content) {
      return res.status(400).json({
        success: false,
        data: {},
        message: "Bad Request",
        err: "Please provide at least one field to update",
      });
    }
    const noteId = Number(req.params.id);
    const note = notes.find((n) => n.id === noteId);

    if (!note) {
      return res.status(404).json({
        success: false,
        data: {},
        message: "Not Found",
        err: "Note not found",
      });
    }

    title = title !== undefined ? cleanString(title) : undefined;
    content = content !== undefined ? cleanString(content) : undefined;
    const isSame =
      (title === undefined || title === note.title) &&
      (content === undefined || content === note.content);

    if (isSame) {
      return res.status(200).json({
        success: true,
        data: note,
        message: "No changes detected",
        err: {},
      });
    }

    if (title !== undefined) note.title = title;
    if (content !== undefined) note.content = content;

    note.updated_at = new Date();

    return res.status(200).json({
      success: true,
      data: note,
      message: "Note updated successfully",
      err: {},
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      data: {},
      message: "Failed to update note",
      err: "Internal server error",
    });
  }
}
//controller to get notes based on filter

function searchNotes(req, res) {
  try {
    let query = cleanString(req.query.q);

    if (isEmpty(query)) {
      return res.status(400).json({
        success: false,
        data: {},
        message: "Bad Request",
        err: "Search query cannot be empty",
      });
    }

    query = query.toLowerCase();

    const results = notes.filter(
      (note) =>
        note.title.toLowerCase().includes(query) ||
        note.content.toLowerCase().includes(query),
    );

    return res.status(200).json({
      success: true,
      data: results,
      message: "Search completed successfully",
      err: {},
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      data: {},
      message: "Search failed",
      err: "Internal server error",
    });
  }
}

module.exports = {
  createNote,
  getAllNotes,
  updateNote,
  searchNotes,
};
