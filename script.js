document.addEventListener("DOMContentLoaded", () => {

const btn = document.getElementById("btn");
const grid = document.getElementById("container-grid");
const style = document.getElementById("style");
  const heading = style.querySelector(".heading");

btn.addEventListener("click", () => {
  const yourName = document.getElementById("your-name").value.trim();
  const theirName = document.getElementById("their-name").value.trim();

  if (!yourName || !theirName) {
    alert("Please enter both names before submitting.");
    return;
  }
  
  const loveScore = Math.floor(Math.random() * 100) + 1;
  let score;

  if (loveScore >= 1 && loveScore <= 25) {
        score = loveScore + "% Yikes!";
    } else if (loveScore >= 26 && loveScore <= 50) {
        score = loveScore + "% That's...ok.";
    } else if (loveScore >= 51 && loveScore <= 75) {
        score = loveScore + "% Good match.";
    } else if (loveScore >= 76 && loveScore <= 100) {
        score = loveScore + "% True Love!";
    } else {
        score = "Error";
    }

    grid.remove();
    heading.remove();
    const caption = document.createElement("h1");
    caption.textContent = "Your love score is:";
    const result = document.createElement("h2");
    result.textContent = score;
    const button = document.createElement("button");
    button.textContent = "Try Again";
    
    button.addEventListener("click", () => {
  if (button.textContent === "Try Again") {
    location.reload();
  }
});

    button.id = "btn";
    result.style.marginTop = "40px";
    style.replaceChildren(caption, result, button);
});

});
