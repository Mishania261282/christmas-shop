import burger from "./burger.js";
import Slider from "./slider.js";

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
