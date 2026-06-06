import express from "express";
import axios from "axios";
import { fileURLToPath } from "url";
import { dirname } from "path";
import bodyParser from "body-parser";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = 3001;

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));
app.set("view engine", "ejs");
app.set("views", "./views");

app.get("/", (req, res) => {
  res.render("index");
});

app.post("/search", async (req, res) => {
  const destination = req.body.destination;

  const formattedDestination = destination.trim().replace(/ /g, "_");

  const wikiURL = `https://en.wikipedia.org/api/rest_v1/page/summary/${formattedDestination}`;

  try {
    const response = await axios.get(wikiURL, {
      headers: {
        "User-Agent": "CambodiaGuide/1.0 (Node.js; Educational Project)",
      },
    });
    const data = response.data;
    const place = data.title;
    const description = data.extract;
    const image = data.thumbnail ? data.thumbnail.source : null;
    const wikiUrl = data.content_urls?.desktop?.page || null;

    let coordinates = null;
    if (data.coordinates) {
      const { lat, lon } = data.coordinates;
      coordinates = `${lat.toFixed(4)}°N, ${lon.toFixed(4)}°E`;
    }

    res.render("destination", {
      place,
      description,
      image,
      wikiUrl,
      coordinates,
    });
  } catch (error) {
    console.error("Error fetching from Wikipedia:", error.message);

    if (error.response && error.response.status === 404) {
      res.render("index", {
        error: `We couldn't find "${destination}". Try another destination!`,
      });
    } else {
      res.status(500).send("Something went wrong. Please try again.");
    }
  }
});

app.listen(PORT, () => {
  console.log(`🇰🇭 Cambodia Travel Guide running at http://localhost:${PORT}`);
});
