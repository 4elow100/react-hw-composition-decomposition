import {ExchangeRate} from "./ExchangeRate.jsx";

/**
 * Данный блок отвечает за отрисовку списка курса валют и иных финансовых показателей
 * */
export const ExchangeRateList = () => {
  /** В этом компоненте будет запрос данных об актуальных курсах необходимых валют
   * и дальнейшая передача этих данных в компоненты курса для отрисовки */
  return (
    <>
      <div className="exchange-field">
        <div className="exchange-rate-list">
          {/** P.S. Данный список был выбран только для показа на макете.
           Впоследствии это будет переменная-список, генерируемый после выполнения запроса */}
          {["USD", "EUR", "НЕФТЬ"].map((item) => (
            <ExchangeRate item={item}/>
          ))}
        </div>
        <div className="exchange-more-btn">...</div>
      </div>
    </>
  )
}