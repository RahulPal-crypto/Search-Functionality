import Card from './component/card/Card.jsx';
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Info } from './component/info/Info.jsx';
function App() {
  return (
    <BrowserRouter> 
    <Routes>
    <Route path = "/" element={<Card />} />
    <Route path = "/info/:id" element = {<Info />} />
    </Routes>
      
    </BrowserRouter>
  )
}
export default App;