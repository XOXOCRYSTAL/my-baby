const flap = document.querySelector('.flap');
const heart = document.querySelector('.heart');
const photo = document.getElementById('photo');
const letter = document.getElementById('letter');

let step = 0;

heart.addEventListener('click', () => {
  if (step === 0) {
    flap.classList.add('open');
    setTimeout(() => {
      photo.classList.add('show');
    }, 1000); // hintayin matapos ang flap animation
    step = 1;
  }
});

photo.addEventListener('click', () => {
  if (step === 1) {
    photo.classList.add('behind');
    letter.classList.add('show');
    step = 2;
  }
});
