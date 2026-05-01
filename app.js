const express = require("express");
const axios = require("axios");
const bodyParser = require("body-parser");

const app = express();
const PORT = process.env.PORT || 4000;

app.set("view engine", "ejs");
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

app.get("/", (req, res) => {
  res.render("index", { data: null, error: null });
});

app.post("/price", async (req, res) => {
  const symbol = req.body.symbol;

  try {
    const response = await axios.get(
      `https://api.blockchain.com/v3/exchange/tickers/${symbol}`
    );

    const data = response.data;

    res.render("index", {
      data: {
        symbol: data.symbol,
        price: data.price_24h,
        volume: data.volume_24h
      },
      error: null
    });
  } catch (err) {
    res.render("index", {
      data: null,
      error: "Invalid symbol or API error."
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
