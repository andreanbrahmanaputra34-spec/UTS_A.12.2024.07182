function showTime(){
  const now = new Date();
  document.getElementById('clock').textContent = " | " + now.toLocaleTimeString();
}
setInterval(showTime,1000);
showTime();