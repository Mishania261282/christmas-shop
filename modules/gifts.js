import burger from "./burger.js";
import getTabs from "./tabs.js";
import scrollButton from "./scrollButton.js";
//запускаем функцию burger(),для того чтобы бургер заработал.
burger();
//активируем табы переключения подарков
getTabs("../assets/data/data.json");
//активируем кнопку прокрутки вверх странички
scrollButton();
