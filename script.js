const diceImages = document.querySelectorAll("img");
const title = document.querySelector("h1");

const rollDice = () => {
  const first = Math.floor(Math.random() * 6) + 1;
  const second = Math.floor(Math.random() * 6) + 1;

  diceImages[0].src = `assets/dice${first}.png`;
  diceImages[1].src = `assets/dice${second}.png`;

  if (first > second) {
    title.textContent = "🚩 THE WINNER IS USER 1";
  } else if (first < second) {
    title.textContent = "🚩 THE WINNER IS USER 2";
  } else {
    title.textContent = "🤝 IT'S A DRAW";
  }
};

rollDice();
