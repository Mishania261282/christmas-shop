import getData from "./getData.js";
//получил контейнер в который буду вставлять карточки
let container = document.querySelector(".images__wrapper");

// const cards = container.children;
// const cardsArray = [...cards];
// console.log(cardsArray);

export default async function activeTabs(tab) {
  try {
    const data = await getData();
    let result;
    container.textContent = "";
    entryCategory(data);

    //функция выводит массив карточек

    function entryCategory(array) {
      array.forEach((card) => {
        container.innerHTML += ` <div class="images-container__card card">
        <img
          src="../assets/images/${card.category.slice(4).toLowerCase()}.png"
          alt="image1"
          class="card__image"
        >
        <div class="card__description">
          <h3 class="card__caption card__caption_${card.category
            .slice(4)
            .toLowerCase()}">${card.category}</h3>
          <h4 class="card__text">${card.name}</h4>
        </div>
      </div>`;
      });
    }

    //получил массив табов tabs
    const tabsContainer = document.querySelector(".gifts__tabs");
    const tabs = [...tabsContainer.children];

    // на каждый таб навешивается обработчик событий
    tabs.forEach(
      (tab) =>
        (tab.onclick = function (event) {
          const tabTarget = Number(this.getAttribute("data-tab"));

          tabs.forEach((tab) => {
            tab.classList.remove("tab_active");
            tab.disabled = false;
          });
          this.classList.add("tab_active");
          this.disabled = true;

          switch (tabTarget) {
            case 1:
              container.textContent = "";
              entryCategory(data);
              break;
            case 2:
              container.textContent = "";              
              result = data.filter(({ category }) => category === "For Work");
              entryCategory(result);
              break;
            case 3:
              container.textContent = "";
              result = data.filter((item) => {
                return item.category === "For Health";
              });
              entryCategory(result);
              break;
            case 4:
              container.textContent = "";
              result = data.filter(
                ({ category }) => category === "For Harmony"
              );
              entryCategory(result);
              break;
            default:
              break;
          }
        })
    );
  } catch (error) {
    alert(error);
  }
}
