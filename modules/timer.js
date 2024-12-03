export default class Timer {
  day = document.getElementById("day");
  now = new Date();
  dateNow = Date.now();
  newYear = new Date(`1 Jan ${this.now.getFullYear() + 1} 00:00:00`);
  entry() {
    console.log(this.dateNow);
    console.log(this.newYear);
    console.log(this.now);
    console.log(this.now.getFullYear());
    console.log(this.now.getDate());
    console.log(this.now.getHours());
    console.log(this.now.getMinutes());
    console.log(this.now.getSeconds());
    console.log(this.now.getUTCDate());
    console.log(this.now.getUTCFullYear());
    console.log(day);
    console.log(hour);
    console.log(min);
    console.log(sec);
  }
  timeCounter() {
    let dif = this.newYear - Date.now();

    let d = Math.floor(dif / 1000 / 60 / 60 / 24);
    let h = Math.floor((dif / 1000 / 60 / 60) % 24 + 3);
    let m = Math.floor((dif / 1000 / 60) % 60);
    let s = Math.floor((dif / 1000) % 60);

    this.day.innerHTML = d;
    hour.innerHTML = h;
    min.innerHTML = m;
    sec.innerHTML = s;
  }
}
