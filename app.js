const express = require("express");
const maqdisRoutes = require("./routes/maqdisRoutes");

const app = express();
const PORT = 3000;

app.use(express.json());

// routes
app.use("/api", maqdisRoutes);

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});