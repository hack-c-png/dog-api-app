const express = require("express");
const fetch = require("node-fetch");

const app = express();

app.get("/", async (req, res) => {
  try {
    // Dog APIからランダムな犬画像を取得
    const response = await fetch("https://dog.ceo/api/breeds/image/random");
    const data = await response.json();
    const imageUrl = data.message;

    // HTMLを返す
    res.send(`
      <h1>ランダムな犬の画像</h1>
      <img src="${imageUrl}" alt="dog" style="max-width:400px;">
    `);
  } catch (error) {
    res.send("エラーが発生しました: " + error.message);
  }
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});