import {BrowserRouter as Router,Routes,Route} from 'react-router-dom'
import Login from './routes/Login'
import Register from './routes/Register'
import Error from './routes/Error'
import Dashboard from './routes/Dashboard'

function App() {
  

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login/>}/>
        <Route path="/register" element={<Register/>}/>
        <Route path="/Dashboard" element={<Dashboard/>}/>
        <Route path="/Error" element={<Error/>}/>
      </Routes>
    </Router>
  )
}

export default App
