
import 'bootstrap/dist/css/bootstrap.min.css';
import Header from './Component/Header';
import {Routes, Route} from 'react-router';
import Home from './Pages/Home';
import About from './Pages/About';
import Meet from './Pages/Meet';
import Game from './Pages/Game';





function App() {
 
  return (
    <>
    <Header />

    <Routes>
      <Route path='/' element={<Home/>} />
      <Route path='/about' element={<About/>} />
      <Route path='/meet' element={<Meet/>} />
      <Route path='/game' element={<Game/>} />
    </Routes>

    </>
    
  )
}

export default App
