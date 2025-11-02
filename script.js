// Floating hearts animation
const heartsContainer = document.getElementById('hearts');

function createHeart() {
  const heart = document.createElement('div');
  heart.classList.add('heart');
  heart.innerHTML = '💖';
  heart.style.left = Math.random() * 100 + 'vw';
  heart.style.fontSize = Math.random() * 20 + 15 + 'px';
  heart.style.animationDuration = Math.random() * 3 + 3 + 's';
  heartsContainer.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 6000);
}

setInterval(createHeart, 300);

// Surprise button click
document.getElementById('wishBtn').addEventListener('click', () => {
  const mainContainer = document.getElementById('mainContainer');
  const surprise = document.getElementById('surpriseSection');
  const music = document.getElementById('bgMusic');

  // Fade out main container
  mainContainer.style.opacity = '0';
  setTimeout(() => {
    mainContainer.style.display = 'none';
    surprise.classList.add('show');
    music.play();
  }, 1000);
});
