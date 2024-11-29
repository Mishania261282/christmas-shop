import getData from "./getData.js";
import outputCards from "./outputCards.js";

//получил контейнер в который буду вставлять карточки
let container = document.querySelector(".images-container__wrapper");

export default async function getBestGifts(url) {
  try {
    container.textContent = "";
    let max;

    const data = await getData(url);

    //выводим полученные 4 картинки на экран
    const array = [];
    max = data.length;

    //получаем 1 рандомную карточку
    function getRandomCard(max) {
      return data[Math.floor(Math.random() * max)];
    }
    //получаем 4 рандомные карточки
    function getRandomCards() {
      for (let index = 0; index < 4; index++) {
        array.push(getRandomCard(max));
      }
      return array;
    }
    //выводим 4 рандомные карточки на экран главной странички
    getRandomCards();
    outputCards(array, container,"./assets");
  } catch (error) {
    alert(error);
  }
}
