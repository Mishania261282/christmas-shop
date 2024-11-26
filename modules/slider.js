export default class Slider {
  // Переменные для работы слайдера
  // Исходные данные по слайдеру (const)
  windowInnerWidth = document.querySelector(".slider__wrapper");
  slider = document.querySelector(".slider-row");
  sliderLine = document.querySelector(".slider-row__container");
  next = document.querySelector(".slider__button_next");
  prev = document.querySelector(".slider__button_prev");
  sliderCount = 0;
  sliderCountMax;
  sliderWidth;
  sliderLineWidth;
  slideWidth;
  constructor() {}
  // Задает нужную ширину слайда и количество кликов для прокрутки всего слайдера(3 клика или 6
  //согласно проект-дизайну)в зависимости от ширины экрана.
  showSlide() {
    this.sliderCount = 0;
    this.sliderWidth = this.slider.offsetWidth;
    this.sliderLineWidth = this.sliderLine.offsetWidth;

    //https://habr.com/ru/articles/509258/  размеры окон

    window.screen.availWidth >= 768
      ? (this.sliderCountMax = 3)
      : (this.sliderCountMax = 6);
    this.slideWidth =
      (this.sliderLineWidth - this.sliderWidth) / this.sliderCountMax;

    this.prev.disabled = true;
    this.next.disabled = false;
    this.prev.classList.add("slider__button_disable");
    this.next.classList.remove("slider__button_disable");
    this.scrollSlider();
  }
  // Перелистывает слайд вперед
  nextSlide() {
    this.sliderCount++;
    if (this.sliderCount === this.sliderCountMax) {
      this.next.classList.add("slider__button_disable");
      this.next.disabled = true;
      this.sliderCount = this.sliderCountMax;
    } else {
      this.prev.classList.remove("slider__button_disable");
      this.next.classList.remove("slider__button_disable");
      this.next.disabled = false;
      this.prev.disabled = false;
    }

    this.scrollSlider();
  }
  // Перелистывает слайд назад
  prevSlide() {
    this.sliderCount--;
    if (this.sliderCount === 0) {
      this.prev.classList.add("slider__button_disable");
      this.prev.setAttribute("disabled", true);
      this.sliderCount = 0;
    } else {
      this.prev.classList.remove("slider__button_disable");
      this.next.classList.remove("slider__button_disable");
      this.next.removeAttribute("disabled");
      this.prev.removeAttribute("disabled");
    }
    this.scrollSlider();
  }

  // Задает шаг перемещения слайдов
  scrollSlider() {
    this.sliderLine.style.transform = `translateX(${
      -this.sliderCount * this.slideWidth
    }px)`;
  }
  //Автоматическое перелистывание слайдов
  autoSlider() {
    setInterval(() => {
      this.nextSlide();
      if (this.sliderCount === this.sliderCountMax) {
        this.sliderCount = 0;
      }
    }, 3000);
  }
}
