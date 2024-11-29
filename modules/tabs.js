import getData from "./getData.js";
import outputCards from "./outputCards.js";

//получил контейнер в который буду вставлять карточки
let container = document.querySelector(".images__wrapper");

export default async function activeTabs(url) {
  try {
    const data = await getData(url);
    let result;
    container.textContent = "";
    //по умолчанию активный tab All, поэтому вывожу по дефолту все карточки на экран
    outputCards(data, container, "../assets");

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
              outputCards(data, container, "../assets");
              break;
            case 2:
              container.textContent = "";
              result = data.filter(({ category }) => category === "For Work");
              outputCards(result, container, "../assets");
              break;
            case 3:
              container.textContent = "";
              result = data.filter((item) => {
                return item.category === "For Health";
              });
              outputCards(result, container, "../assets");
              break;
            case 4:
              container.textContent = "";
              result = data.filter(
                ({ category }) => category === "For Harmony"
              );
              outputCards(result, container, "../assets");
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
