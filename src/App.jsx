
import data from '../data.json'
import { BrowserRouter, Route, Routes } from 'react-router'
import { Home } from './pages/Home/Home'
import { Header } from './components/Header/Header'
import { Menu } from './pages/Menu/Menu'
import { About } from './pages/About/About'
import { Review } from './pages/Review/Review'
import { Contact } from './pages/Contact/Contact'
import { NotFound } from './pages/NotFound/NotFound'
import { Footer } from './components/Footer/Footer'

function App() {

  return (
    <>
    <BrowserRouter>
      <Header data={data}/>

      <Routes>
        <Route path='/' element={<Home data={data}/>} />
        <Route path='/menu' element={<Menu data={data}/>}/>
        <Route path='/about' element={<About data={data}/>}/>
        <Route path='/review' element={<Review data={data}/>}/>
        <Route path='/contact' element={<Contact data={data}/>}/>
        <Route path='*' element={<NotFound />}/>
      </Routes>

      <Footer data={data}/>
    </BrowserRouter>
    </>
  )
}

export default App
