const quoteEl = document.getElementById('quote');
const bigBtn = document.getElementById('bigBtn');
const catSelect = document.getElementById('category');

const quotes = {
  motivation: [
    "Believe in yourself and all that you are.",
    "Push yourself because no one else will.",
    "Dream it. Wish it. Do it."
  ],
  education: [
    "Education is the passport to the future.",
    "Learning never exhausts the mind.",
    "The beautiful thing about learning is that no one can take it away from you."
  ],
  love: [
    "Love is the bridge between you and everything.",
    "You are my today and all of my tomorrows.",
    "In your smile, I see something more beautiful than stars."
  ],
  life: [
    "Life is short, make it sweet.",
    "Take the moment and make it perfect.",
    "Life is a one-time offer, use it well."
  ]
};

bigBtn.addEventListener('click', () => {
  const category = catSelect.value;
  const list = quotes[category];
  const random = list[Math.floor(Math.random() * list.length)];

  quoteEl.textContent = random;
});
