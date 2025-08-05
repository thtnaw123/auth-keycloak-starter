import express from "express";
const router = express.Router();

let documents = {
  "tehut3b@gmail.com": ["Document1", "Document2"],
  "abel@gmail.com": ["Document3", "Document4"],
  "naol@gmail.com": ["Document5", "Document6"],
};
const getDocuments = (req, res) => {
  const userEmail = req.user.email;
  console.log(`Fetching documents for user: ${userEmail}`);
  if (!userEmail) {
    return res.status(400).json({ error: "User email is required" });
  }

  res.status(200).json(documents[userEmail] || []);
};

router.get("/", getDocuments);

export default router;
