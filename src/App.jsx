import './App.css'
import { PasswordBar,Login,Signup, Recovery} from './Components'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

function App() {

  return (
    <>
      <Router>
        <Routes>
          <Route path='/' element={<PasswordBar/>}/>
          <Route path='/login' element={<Login/>}/>
          <Route path='/signup' element={<Signup/>}/>
          <Route path='/recover' element={<Recovery/>}/>
        </Routes>
      </Router>
    </>
  )
}

export default App
