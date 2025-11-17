import {NewsToolbar} from "./NewsToolbar.jsx";
import {NewsList} from "./NewsList.jsx";
import {ExchangeRateList} from "./ExchangeRateList.jsx";
import {CurrentDate} from "../Common/CurrentDate.jsx";

/**
 * Блок со списком новостей и курсом валют
 * */
export const NewsWidget = () => {
  /** Данный компонент будет хранить состояние выбранного фильтра новостей
   * и передавать его в тулбар, а также по этому фильтру генерировать список новостей
   * и передавать его в соответствующий компонент для отрисовки на странице
   * */
  return (
    <>
      <div className="news-widget-container">
        <div className="news-widget-bar">
          <NewsToolbar/>
          <CurrentDate/>
        </div>
        {/** P.S. В данный компонент передан массив с цифрами только для отображения списка новостей на макете.
         Впоследствии это будет список из объектов с данными новостей*/}
        <NewsList news={[1, 2, 3, 4, 5]}/>
        <ExchangeRateList/>
      </div>
    </>
  )
}