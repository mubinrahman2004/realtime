function updateClock() {
  const now = new Date();
  
  let h = now.getHours() % 12;
  let m = now.getMinutes();
  let s = now.getSeconds();
  let ms = now.getMilliseconds();

  let hourDeg = (h * 30) + (m * 0.5);
  let minuteDeg = (m * 6) + (s * 0.1);
  let secondDeg = (s * 6) + (ms * 0.006);

  document.getElementById("hour").style.transform = `rotate(${hourDeg}deg)`;
  document.getElementById("minute").style.transform = `rotate(${minuteDeg}deg)`;
  document.getElementById("second").style.transform = `rotate(${secondDeg}deg)`;

  // Digital Time
  let hh = format(now.getHours());
  let mm = format(now.getMinutes());
  let ss = format(now.getSeconds());
  document.getElementById("digital").innerHTML = `${hh}:${mm}:${ss}`;

  // Date
  let d = format(now.getDate());
  let month = format(now.getMonth() + 1);
  let y = now.getFullYear();
  document.getElementById("date").innerHTML = `${d}-${month}-${y}`;

  requestAnimationFrame(updateClock);
}

function format(i) {
  return i < 10 ? "0" + i : i;
}

updateClock();
