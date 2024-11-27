export default async function getData() {
    try {      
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
  
      return data;
    } catch (error) {
        alert(error);
      }
    }  