const express = require("express");
const fs = require("fs");

const app = express();
app.use(express.static(__dirname));

const STORY_FILE = "story.json";
let index = 0;

// Read story
function readStory() {
  return JSON.parse(fs.readFileSync(STORY_FILE));
}

// START / RESET STORY
app.get("/start", (req, res) => {
  index = 0;
  res.json({ line: "🎮 Adventure started. Click Next!" });
});

// NEXT LINE
app.get("/next", (req, res) => {
  const story = readStory();

  if (index < story.length) {
    res.json({ line: story[index] });
    index++;
  } else {
    res.json({ line: "🎉 The End of the Adventure!" });
  }
});

// EXIT GAME
app.get("/exit", (req, res) => {
  const story = readStory();
  index = story.length;
  res.json({ line: "❌ You exited the game." });
});

app.listen(3000, () => {
  console.log("✅ Server running on http://localhost:3000");
});

// const express = require("express");
// const fs = require("fs");

// const app = express();
// app.use(express.static(__dirname));

// const STORY_FILE = "story.json";
// let index = 0;

// // Read story from JSON file
// function readStory() {
//   return JSON.parse(fs.readFileSync(STORY_FILE));
// }

// // API: get next story line
// app.get("/next", (req, res) => {
//   const story = readStory();

//   if (index < story.length) {
//     res.json({ line: story[index] });
//     index++;
//   } else {
//     res.json({ line: "🎉 The End of the Adventure!" });
//   }
// });

// // API: exit game (END STORY)
// app.get("/exit", (req, res) => {
//index = story.length;
//res.json({ line: "❌ You exited the game." });
// });

// app.listen(3000, () => {
//   console.log("✅ Server running on http://localhost:3000");
// });
