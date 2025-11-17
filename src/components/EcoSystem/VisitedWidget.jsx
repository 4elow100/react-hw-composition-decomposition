import {EcoSystemService} from "./EcoSystemService.jsx";

/**
 * Данный компонент отвечает за отрисовку виджета информации о посещаемых сайтах и запросах
 * */
export const VisitedWidget = () => {
  /** visited - список объектов с выжимкой по посещенным сайтам, генерируется в результате запроса,
   * на данный момент сделано таким образом для заглушки */
  const visited = [
    {
      category: "Недвижимость",
      content: "о сталинках",
    },
    {
      category: "Маркет",
      content: "люстры и светильники",
    },
    {
      category: "Авто.ру",
      content: "привод 4х4 до 500 000",
    },
  ]
  return (
    <>
      <EcoSystemService title="Посещаемое">
        <ul className="visited-list">
          {visited.map((item) => (
            <li className="visited-item">
              <span className="visited-category">{item.category}</span>
              <span> - </span>
              <span className="visited-content">{item.content}</span>
            </li>
          ))}
        </ul>
      </EcoSystemService>
    </>
  )
}