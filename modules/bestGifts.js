//получил контейнер в который буду вставлять карточки
let container = document.querySelector(".images-container__wrapper");

// const cards = container.children;
// const cardsArray = [...cards];
// console.log(cardsArray);

export default async function getBestGifts(tab) {
  try {
    container.textContent = "";
    let max;
    const url = "../assets/data/data.json";
    //присваиваем имя нашему запросу fetch()
    let response = fetch(url);
    //получаем результат нашего запроса с сервера API
    let result = await response;
    if (!result.ok) {
      throw Error(result.status + " - too many request");
    }
    console.log(result.statusText);
    //обрабатываем полученные данные в читаемый формат json()
    let data = await result.json();
    if (data.total === 0) {
      alert("По вашему запросу ничего не найдено.");
    }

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
    array.forEach((card) => {
      container.innerHTML += ` <div class="images-container__card card">
    <img
      src="./assets/images/${card.category.slice(4).toLowerCase()}.png"
      alt="image1"
      class="card__image"
    >
    <div class="card__description">
      <h3 class="card__caption card__caption_${card.category.slice(4).toLowerCase()}">${card.category}</h3>
      <h4 class="card__text">${card.name}</h4>
    </div>
  </div>`;
    });
  } catch (error) {
    alert(error);
  }
}
