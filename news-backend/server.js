import express from "express";
import cors from "cors";
import fetch from "node-fetch";

const app = express();
app.use(cors());

// ADD THIS ROUTE (FIX)
app.get("/", (req, res) => {
  res.send("API is running...");
});

app.get("/news", async (req, res) => {
  try {
    const category = (req.query.category || "general").toLowerCase();
    const pageSize = parseInt(req.query.pageSize) || 20;

    const url = `https://newsapi.org/v2/top-headlines?country=us&category=${category}&pageSize=${pageSize}&apiKey=a9723d567152461fb280423d33d47248`;

    const response = await fetch(url);

    const data = await response.json();
    console.log("API Data:", data);

    const filteredArticles = Array.isArray(data.articles)
      ? data.articles.filter((article) => article.urlToImage)
      : [];

    res.json({ ...data, articles: filteredArticles });

  } catch (error) {
    console.error("Error in backend:", error);
    res.status(500).json({ error: "Server Error" });
  }
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
