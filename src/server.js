const express = require("express");
const env = require("dotenv");
const noteRoutes = require("./routes/notes.routes");
env.config({ quiet: true });
const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/api/v1", noteRoutes);
const PORT = process.env.PORT || 3001;
app.listen(3000, () => {
  console.log(`Server started at port 3000`);
});
