
/**
 * Данный компонент отвечает за отрисовку строки и кнопки поиска
 * */
export const SearchForm = () => {
  return (
    <form className="search-form">
      <input type="text" className="search-input"/>
      <button type="submit" className="search-btn">Поиск</button>
    </form>
  )
}