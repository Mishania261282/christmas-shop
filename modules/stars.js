import star from "./star.js";
export default function stars(length) {
  console.log(length);
  let result = "";
  let counter = 0;

  for (let i = 0; i < 5; i++) {
    if (counter < length) {
      result += `<span class="stars__star">${star("#ff4646")}</span>`;
    } else {
      result += `<span class="stars__star">${star()}</span>`;
    }
    counter++;
  }
  return result;
}
