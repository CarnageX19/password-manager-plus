import './App.css'
import { PasswordBar,Login,Signup, Protected } from './Components'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

function App() {

  return (
    <>
      <Router>
        <Routes>
          <Route path='/' element={<PasswordBar/>}/>
          <Route path='/login' element={<Login/>}/>
          <Route path='/signup' element={<Signup/>}/>
          <Route path='/protected' element={<Protected/>}/>
        </Routes>
      </Router>
    </>
  )
}

export default App
