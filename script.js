"use strict";

// DOM MANIPULATION DEMO:

// console.log(document.querySelector(".message").textContent);

// document.querySelector(".message").textContent = "Correct Number!";

// document.querySelector(".number").textContent = 13;
// document.querySelector(".score").textContent = 10;

// document.querySelector(".guess").value = 23;
// console.log(document.querySelector(".guess").value);

// function expression

// const x = function(){
//     console.log(23);
// }










// REAL CODE FOR GAME:

// generate number
let secretNumber = Math.trunc(Math.random() * 20) + 1;

let score = 20;

let highscore = 0;

const displayMessage = function(message){
  document.querySelector(".message").textContent = message;
}

document.querySelector(".check").addEventListener("click", function () {
  const guess = Number(document.querySelector(".guess").value);
  console.log(guess, typeof guess);

  //if there is no number in input box
  if (!guess) {
    // document.querySelector(".message").textContent = "❌ NO Nmber !";
    displayMessage("❌ NO Nmber !");
  }

  //User guess right
  else if (guess === secretNumber) {
    // document.querySelector(".message").textContent = "🎉Correct Number...";
    displayMessage("🎉Correct Number...")


    // when num is correct then show user other condition game is ongoing
    document.querySelector(".number").textContent = secretNumber;

    document.querySelector("body").style.backgroundColor = "#60b347";
    document.querySelector(".number").style.width = "30rem";

    if (score > highscore) {
      highscore = score;
      document.querySelector(".highscore").textContent = highscore;
    }
  }

  // when guess ! = secretnumber
  else if(guess != secretNumber){
    if(score > 1){
      // document.querySelector(".message").textContent = guess > secretNumber ? "📈 To High!" : "📉 To Low!";
      displayMessage(guess > secretNumber ? "📈 To High!" : "📉 To Low!")
      score--;
      document.querySelector(".score").textContent = score;
    }
    // when score is  "0"
    else{
      // document.querySelector(".message").textContent = "😢You Lost Game..";
      displayMessage("😢You Lost Game..")
      document.querySelector(".score").textContent = 0;
    }
  }

  //   when number is to high
  // else if (guess > secretNumber) {
  //   if (guess > 1) {
  //     document.querySelector(".message").textContent = "📈 To High!";
  //     score--;
  //     document.querySelector(".score").textContent = score;
  //   } else {
  //     document.querySelector(".message").textContent = " 😢 You Lost Game..";
  //     document.querySelector(".score").textContent = 0;
  //   }
  // }

  //   when number is to low
  // else if (guess < secretNumber) {
  //   if (guess > 1) {
  //     document.querySelector(".message").textContent = " 📉 To Low!";
  //     score--;
  //     document.querySelector(".score").textContent = score;
  //   } else {
  //     document.querySelector(".message").textContent = " 😢You Lost Game..";
  //     document.querySelector(".score").textContent = 0;
  //   }
  // }
});

document.querySelector(".again").addEventListener("click", function () {
  secretNumber = secretNumber = Math.trunc(Math.random() * 20) + 1;
  score = 20;
  document.querySelector(".score").textContent = score;
  // document.querySelector(".message").textContent = " Start guessing...";
  displayMessage("Start guessing...");

  document.querySelector(".number").textContent = "?";
  document.querySelector(".guess").value = " ";

  document.querySelector("body").style.backgroundColor = "#222";
  document.querySelector(".number").style.width = "15rem";
});
