import {EcoSystemService} from "./EcoSystemService.jsx";

/**
 * Данный компонент отвечает за отрисовку виджета карты по геолокации
 * */
export const MapWidget = () => {
  const location = "Германии"
  return (
    <>
      <EcoSystemService title={`Карта ${location}`}>
        <div className="map-widget-content">Расписания</div>
      </EcoSystemService>
    </>
  )
}