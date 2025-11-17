import './App.css'
import {NewsWidget} from "./components/News/NewsWidget.jsx";
import {PromoWidget} from "./components/Advertisement/PromoWidget.jsx";
import {SearchWidget} from "./components/SearchField/SearchWidget.jsx";
import {MainAdvert} from "./components/Advertisement/MainAdvert.jsx";
import {EcoSystemSection} from "./components/EcoSystem/EcoSystemSection.jsx";

function App() {

  return (
    <div className="app">
      <div className="top-content">
        <NewsWidget />
        <PromoWidget />
      </div>
      <SearchWidget />
      <MainAdvert  />
      <EcoSystemSection />
    </div>
  )
}

export default App
