const mongoose = require("mongoose");
const app = require("./app");

const PORT = process.env.PORT || 5000;

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.log("Cannot connect to MongoDB:", err.message));

app.listen(PORT, "0.0.0.0", () => console.log(`Listening on ${PORT}`));
