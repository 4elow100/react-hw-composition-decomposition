import {EcoSystemService} from "./EcoSystemService.jsx";

/**
 * Данный компонент отвечает за отрисовку виджета ТВ-программы
 * */
export const TVGuideWidget = () => {
  /** tvGuideList - список объектов с информацией по ТВ-программе, генерируется в результате запроса,
   * на данный момент сделано таким образом для заглушки */
  const tvGuideList = [
    {
      startTime: "02:00",
      title: "ТНТ.Best",
      canalName: "ТНТ International"
    },
    {
      startTime: "02:15",
      title: "Джинглики",
      canalName: "Карусель INT"
    },
    {
      startTime: "02:25",
      title: "Наедине со всеми",
      canalName: "Первый"
    },
  ]
  return (
    <>
      <EcoSystemService title="Телепрограмма">
        <ul className="tvguide-list">
          {tvGuideList.map((item) => (
            <li className="tvguide">
              <span className="tvguide-time">{item.startTime}</span>
              <span className="tvguide-title">{item.title}</span>
              <span className="tvguide-canal">{item.canalName}</span>
            </li>
          ))}
        </ul>
        <button className="stream-btn" type="button">Эфир</button>
      </EcoSystemService>
    </>
  )
}