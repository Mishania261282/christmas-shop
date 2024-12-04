/**функция закрывает и открывает бургер меню и делает экран застывшим,подключая к body свойство: overflow: hidden */
export default function burger() {
  const burger = document.querySelector(".burger");
  const navigation = document.querySelector(".header__navigation");
  burger.addEventListener("click", () => {
    burger.classList.toggle("burger_active");
    navigation.classList.toggle("active");
    document.body.classList.toggle("active");
  });

  
    window.addEventListener("resize", function (params) {
      if (window.innerWidth > 768) {
        document.body.classList.remove("active");
      } else if (window.innerWidth <= 768 & burger.matches(".burger_active")){
        document.body.classList.add("active");
      }
    });
  
  /**при нажатии на линки в бургер меню-меню уезжает,а линк перемещает тебя по якорю */
  const burgerLinks = document.querySelectorAll(".navigation__item a");
  for (let link of burgerLinks) {
    link.addEventListener("click", () => {
      burger.classList.toggle("burger_active");
      navigation.classList.toggle("active");
      document.body.classList.remove("active");
    });
  }
}
