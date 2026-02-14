import express from "express";
import cors from "cors";
import { createRequest, getOpenRequests } from "./firebase/requests.js";

const app = express();

app.use(cors());
app.use(express.json());

/* ===============================
   Test Route
=================================*/
app.get("/", (req, res) => {
  res.send("StudyBuddy Backend Running 🚀");
});


/* ===============================
   Create Request
=================================*/
app.post("/requests", async (req, res) => {
  try {
    const { topic, category, duration, mode, postedBy } = req.body;

    // ✅ Basic required field validation
    if (
      !topic ||
      !category ||
      duration === undefined ||
      !mode ||
      !postedBy
    ) {
      return res.status(400).json({
        error: "All fields are required"
      });
    }

    // ✅ Type validation
    if (typeof duration !== "number" || duration <= 0) {
      return res.status(400).json({
        error: "Duration must be a positive number"
      });
    }

    const id = await createRequest(
      topic,
      category,
      duration,
      mode,
      postedBy
    );

    return res.status(201).json({
      message: "Request created",
      id
    });

  } catch (error) {
    console.error("Create Request Error:", error);
    return res.status(500).json({
      error: "Internal Server Error"
    });
  }
});


/* ===============================
   Get Open Requests
=================================*/
app.get("/requests", async (req, res) => {
  try {
    const requests = await getOpenRequests();
    return res.status(200).json(requests);
  } catch (error) {
    console.error("Get Requests Error:", error);
    return res.status(500).json({
      error: "Internal Server Error"
    });
  }
});


/* ===============================
   Start Server
=================================*/
const PORT = 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
