/* 🌙 Dark Mode */
function toggleDarkMode() {
  document.body.classList.toggle("dark");
  localStorage.setItem("darkMode", document.body.classList.contains("dark"));
}
// Load preference
if (localStorage.getItem("darkMode") === "true") {
  document.body.classList.add("dark");
}

/* 🎡 Carousel */
let images = [
  {src: "https://picsum.photos/id/1015/600/400", caption: "Beautiful Mountain View"},
  {src: "https://picsum.photos/id/1025/600/400", caption: "Happy Dog in the Field"},
  {src: "https://picsum.photos/id/1035/600/400", caption: "Calm Lake at Sunset"},
  {src: "https://picsum.photos/id/1045/600/400", caption: "Forest Path Adventure"}
];
let index = 0;
const slide = document.getElementById("slide");
const caption = document.getElementById("caption");
const indicators = document.getElementById("indicators");

function updateCarousel() {
  slide.src = images[index].src;
  caption.innerText = images[index].caption;
  document.querySelectorAll(".dot").forEach((dot, i) => {
    dot.classList.toggle("active", i === index);
  });
}

function next() {
  index = (index + 1) % images.length;
  updateCarousel();
}

function prev() {
  index = (index - 1 + images.length) % images.length;
  updateCarousel();
}

function goToSlide(i) {
  index = i;
  updateCarousel();
}

// Create indicators
images.forEach((_, i) => {
  let dot = document.createElement("span");
  dot.className = "dot" + (i === 0 ? " active" : "");
  dot.onclick = () => goToSlide(i);
  indicators.appendChild(dot);
});

// Auto-slide every 5s
setInterval(next, 5000);

/* 📝 Quiz */
let questions = [
  { q: "What does CSS stand for?", options: ["Cascading Style Sheets", "Computer Styled Section", "Creative Styling System"], answer: 0 },
  { q: "Which language runs in a web browser?", options: ["Python", "C++", "JavaScript"], answer: 2 },
  { q: "What does HTML stand for?", options: ["HyperText Markup Language", "Home Tool Markup Language", "Hyperlinks and Text Markup Language"], answer: 0 }
];

let currentQ = 0, score = 0;
const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const resultEl = document.getElementById("result");

function loadQuestion() {
  if (currentQ < questions.length) {
    let q = questions[currentQ];
    questionEl.innerText = q.q;
    optionsEl.innerHTML = "";
    q.options.forEach((opt, i) => {
      let btn = document.createElement("button");
      btn.innerText = opt;
      btn.onclick = () => checkAnswer(i);
      optionsEl.appendChild(btn);
    });
  } else {
    questionEl.innerText = "Quiz Finished!";
    optionsEl.innerHTML = "";
    resultEl.innerText = `Your Score: ${score}/${questions.length}`;
  }
}

function checkAnswer(i) {
  if (i === questions[currentQ].answer) {
    score++;
  }
  currentQ++;
  loadQuestion();
}

loadQuestion();

/* 🤣 Fetch Data from Joke API */
async function getJoke() {
  try {
    let response = await fetch("https://official-joke-api.appspot.com/random_joke");
    let data = await response.json();
    document.getElementById("jokeBox").innerHTML = `<b>${data.setup}</b><br>😂 ${data.punchline}`;
  } catch (error) {
    document.getElementById("jokeBox").innerText = "Oops! Couldn't fetch a joke.";
  }
}
