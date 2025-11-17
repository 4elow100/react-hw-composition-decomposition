
/**
 * Данный компонент служит шаблоном для всех виджетов сервисов экосистемы компании
 * */
export const EcoSystemService = ({title, children}) => {
  return (
    <div className="ecosystem-service">
      <h2 className="ecosystem-service-title">{title}</h2>
      <div className="ecosystem-service-body">{children}</div>
    </div>
  )
}