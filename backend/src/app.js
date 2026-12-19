
const express = require("express");
const notesRoutes = require("./routes/notesRoutes");
const connectDB = require("./config/db");
const dotenv = require("dotenv");
dotenv.config();
const rateLimiter = require("./middleware/ratelimiter");
const cors = require("cors");
const port = process.env.PORT || 5001;


const app = express();

app.use(express.json());

app.use(cors({ origin: "http://localhost:5173" }));

app.use(rateLimiter);

app.use("/api/notes", notesRoutes);

connectDB().then(() => {
    app.listen(port, () => {
        console.log("Server started on PORT: ", port);
    })
});
