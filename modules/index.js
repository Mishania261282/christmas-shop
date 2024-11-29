import burger from "./burger.js";
import Slider from "./slider.js";
import Timer from "./timer.js";
import getBestGifts from "./bestGifts.js";


const sliderInstance = new Slider();

// Кнопки листания слайдов вперед и назад (привязка к экзэмпляру sliderInstance иначе теряется контекст)
//и привязка функций листания слайдов тогда шла бы к кнопке,была бы ошибка.
sliderInstance.next.addEventListener(
  "click",
  sliderInstance.nextSlide.bind(sliderInstance)
);
sliderInstance.prev.addEventListener(
  "click",
  sliderInstance.prevSlide.bind(sliderInstance)
);

sliderInstance.showSlide();

//запускаем функцию burger(),для того чтобы бургер заработал.
burger();

// Адаптивность слайдера
window.addEventListener(
  "resize",
  sliderInstance.showSlide.bind(sliderInstance)
);

//запускаю счётчик обратного времени до New Year
const time = new Timer();

setInterval(time.timeCounter.bind(time), 1000);

//запускаем функцию,чтобы получить 4 рандомных подарка на страницу index.html
//url запрашивается относительно главной странички index.html оказывается
getBestGifts("./assets/data/data.json");

