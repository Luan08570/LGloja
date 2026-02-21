const countDownDate = new Date().getTime() + (24 * 60 * 60 * 1000);

setInterval(function() {

  const now = new Date().getTime();
  const distance = countDownDate - now;

  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  const countdown = document.getElementById("countdown");

  if(distance > 0){
    countdown.innerHTML =
      "Oferta termina em: " + hours + "h "
      + minutes + "m "
      + seconds + "s ";
  } else {
    countdown.innerHTML = "Oferta encerrada!";
  }

}, 1000);