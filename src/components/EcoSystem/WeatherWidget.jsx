import {EcoSystemService} from "./EcoSystemService.jsx";

/**
 * Данный компонент отвечает за отрисовку виджета погоды
 * */
export const WeatherWidget = () => {
  /** Объект weather будет сгенерирован в результате запроса погоды,
   * сейчас так сделано для заглушки */
  const weather = {
    imgSrc: "...",
    tempMorning: "+17",
    tempAfternoon: "+20",
    tempNow: "+17"
  }
  return (
    <>
      <EcoSystemService title="Погода">
        <div className="weather-container">
          {/** P.S. div элемент был выбран только для показа на макете */}
          <div className="weather-img"></div>
          <div className="weather-temperature">{weather.tempNow}</div>
          <div className="weather-prediction">
            <div className="weather-morning">Утром {weather.tempMorning},</div>
            <div className="weather-afternoon">днем {weather.tempAfternoon}</div>
          </div>
        </div>
      </EcoSystemService>
    </>
  )
}