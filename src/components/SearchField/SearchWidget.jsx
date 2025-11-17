import {Logo} from "./Logo.jsx";
import {SearchForm} from "./SearchForm.jsx";
import {EcoSystemToolbar} from "./EcoSystemToolbar.jsx";

/**
 * Данный блок отвечает за отрисовку логотипа, поля ввода, кнопок перехода на другие сервисы экосистемы
 * и рекомендаций для поиска
 * */
export const SearchWidget = () => {
  return (
    <div className="search-container">
      <Logo />
      <div className="search-body">
        <EcoSystemToolbar />
        <SearchForm />
        {/** Сделано, как заглушка, сама рекомендация поиска,
         вероятно, будет браться извне, чтобы каждый раз была разная */}
        <div className="search-recommendation-container">Найдется все. Например,
          <span className="search-recommendation"> фаза луны</span>
        </div>
      </div>
    </div>
  )
}