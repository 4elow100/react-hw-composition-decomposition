import {WeatherWidget} from "./WeatherWidget.jsx";
import {VisitedWidget} from "./VisitedWidget.jsx";
import {MapWidget} from "./MapWidget.jsx";
import {TVGuideWidget} from "./TVGuideWidget.jsx";
import {StreamWidget} from "./StreamWidget.jsx";

/**
 * Данный блок отвечает за отрисовку виджетов других сервисов компании кроме поиска
 * */
export const EcoSystemSection = () => {
  return (
    <div className="ecosystem-section">
      <WeatherWidget />
      <VisitedWidget />
      <MapWidget />
      <TVGuideWidget />
      <StreamWidget />
    </div>
  )
}