import {EcoSystemService} from "./EcoSystemService.jsx";

/**
 * Данный компонент отвечает за отрисовку виджета эфира
 * */
export const StreamWidget = () => {
  /** streamList - список объектов с информацией об эфирах, генерируется в результате запроса,
   * на данный момент сделано таким образом для заглушки */
  const streamList = [
    {
      title: "Управление как искусство",
      canalName: "Успех"
    },
    {
      title: "Ночь. Мир в это время",
      canalName: "earthTV"
    },
    {
      title: "Андрей Возн...",
      canalName: "Совершенно секретно"
    },
  ]
  return (
    <>
      <EcoSystemService title="Эфир">
        <ul className="stream-list">
          {streamList.map((item) => (
            <li className="stream">
              {/** P.S. div элемент был выбран только для показа на макете */}
              <div className="stream-img"></div>
              <span className="stream-title">{item.title}</span>
              <span className="stream-canal">{item.canalName}</span>
            </li>
          ))}
        </ul>
      </EcoSystemService>
    </>
  )
}