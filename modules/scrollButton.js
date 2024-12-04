// кнопка скролл появляется при ширине экрана 768px и уже и при прокрутке скролла на 300px вниз

export default function scrollButton(params) {
  window.addEventListener("scroll", trackScroll);
  window.addEventListener("resize", trackResize);
}
function trackResize() {
  const scrollButton = document.querySelector(".scroll-button");
  const scrolled = window.pageYOffset;
  if (scrolled >= 300 && window.innerWidth <= 768) {
    // кнопка появляется
    scrollButton.classList.add("scroll-button_visible");
  } else {
    // иначе исчезает
    scrollButton.classList.remove("scroll-button_visible");
  }
  // обработчик на скролл окна
  window.addEventListener("scroll", trackScroll);
  // обработчик на нажатии
  scrollButton.addEventListener("click", goTop); 

  
}

function trackScroll() {
  const scrollButton = document.querySelector(".scroll-button");
  
  // невидимая за пределами экрана, прокрученная по высоте вверху часть страницы
  const scrolled = window.pageYOffset;
 
  // если прокрутили скролл на 400px вниз
  if (scrolled >= 300 && window.innerWidth <= 768) {
    // кнопка появляется
    scrollButton.classList.add("scroll-button_visible");
  } else {
    // иначе исчезает
    scrollButton.classList.remove("scroll-button_visible");
  }

  // обработчик на нажатии
  scrollButton.addEventListener("click", goTop); 
}

function goTop() {
  // пока не вернулись в начало страницы
  if (window.pageYOffset > 0) {
    // скроллим наверх
    window.scrollBy(0, -20000); // второй аргумент - скорость
    setTimeout(goTop, 0); // входим в рекурсию
  }
}

// console.log(
  //   "document.documentElement.clientWidth",
  //   document.documentElement.clientWidth
  // );
  // console.log("window.innerWidth", window.innerWidth);
  // console.log(
  //   "document.documentElement.scrollWidth",
  //   document.documentElement.scrollWidth
  // );
  // console.log("window.outerWidth", window.outerWidth);
  // console.log("window.screen.availWidth", window.screen.availWidth);
  // console.log("window.screen.width", window.screen.width);