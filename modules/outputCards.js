import stars from "./stars.js";

export default function outputCards(data, container,path) {
  data.forEach((dataCard) => {
    container.innerHTML += ` <div class="images-container__card card">
        <div class="card__image-container">
          <img
            src="${path}/images/${dataCard.category
              .slice(4)
              .toLowerCase()}.png"
            alt="image1"
            class="card__image"
          >
         </div> 
          <div class="card__description">
            <h3 class="card__caption card__caption_${dataCard.category
              .slice(4)
              .toLowerCase()}">${dataCard.category}</h3>
            <h4 class="card__text">${dataCard.name}</h4>
          </div>
        </div>`;
  });

  // создаём модальные окна

  let cards = [...container.children];

  cards.forEach((card, item) => {
    let imgCard = card.querySelector(".card__image-container").innerHTML;    
    let modal = "";

    if (data[item].category === "For Work") {
      card.addEventListener("click", function () {
        modalLaunch();
      });
    } else if (data[item].category === "For Health") {
      card.addEventListener("click", function () {
        card.onclick = modalLaunch();
      });
    } else if (data[item].category === "For Harmony") {
      card.addEventListener("click", function () {
        card.onclick = modalLaunch();
      });
    }

    function modalLaunch() {
      let liveStars = Number(data[item].superpowers.live.slice(1, 2));
      let createStars = Number(data[item].superpowers.create.slice(1, 2));
      let loveStars = Number(data[item].superpowers.love.slice(1, 2));
      let dreamStars = Number(data[item].superpowers.dream.slice(1, 2));

      modal = ` <div class="modal__card modal-card">
        <div class="modal-card__wrapper">
          <div class="card__image-container">
            ${imgCard}
          </div>
          <div class="modal-card__description-card description-card">
            <div class="description-card__card-text card-text">
              <h4 class="card-text__category card-text__category_${data[
                item
              ].category
                .slice(4)
                .toLowerCase()}">${data[item].category}</h4>
              <h3 class="card-text__name">${data[item].name}</h3>
              <p class="card-text__description">${data[item].description}</p>
            </div>
            <div class="description-card__super super">
               <h4 class="super__caption">Adds superpowers to:</h4>
               <div class="super__powers powers">
                <div class="powers__power power">
                   <p class="power__name">Live</p>
                   <p class="power__points">${data[item].superpowers.live}</p>
                   <p class="power__stars stars">
                   ${stars(liveStars)}                    
                   </p>
                </div>
                <div class="powers__power power">
                  <p class="power__name">Create</p>
                   <p class="power__points">${data[item].superpowers.create}</p>
                   <p class="power__stars stars">
                   ${stars(createStars)} 
                   </p>
                </div>
                <div class="powers__power power">
                  <p class="power__name">Love</p>
                   <p class="power__points">${data[item].superpowers.love}</p>
                   <p class="power__stars stars">
                   ${stars(loveStars)} 
                   </p>
                </div>
                <div class="powers__power power">
                  <p class="power__name">Dream</p>
                  <p class="power__points">${data[item].superpowers.dream}</p>
                  <p class="power__stars stars">
                  ${stars(dreamStars)} 
                  </p>
                </div>
               </div>
            </div>
          </div>
        </div>
        <button class="modal-button-close">
          <svg width="40" height="40" viewBox="0 0 40 40" fill="#ECF3F8" xmlns="http://www.w3.org/2000/svg">
            <path d="M30 10L10 30" stroke="#181C29" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M10 10L30 30" stroke="#181C29" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
        </button>        
      </div>`;

      // для того чтобы окно застыло добавляю body свойство overflow:hidden
      document.body.classList.add("active");
      const modalWindow = document.querySelector(".modal-window");
      modalWindow.innerHTML = modal;
      modalWindow.classList.add("active");
      // получаю кнопку для закрытия модального окна
      const modalClose = document.querySelector(".modal-button-close");
      modalClose.addEventListener("click", function () {
        modalWindow.classList.remove("active");
        document.body.classList.remove("active");
      });
      // закрытие модального окна при клике вне его
      modalWindow.addEventListener("click", function (event) {
        if (event.target === modalWindow) {
          // modalWindow.style.visibility = "hidden";
          // modalWindow.style.opacity = 0;
          modalWindow.classList.remove("active");
          document.body.classList.remove("active");
        }
      });
    }
  });
}
