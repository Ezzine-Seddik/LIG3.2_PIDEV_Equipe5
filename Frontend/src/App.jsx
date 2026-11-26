
import './App.css'
/*import './components/Login_Signup'*/
import {Routes, Route, Link}  from 'react-router-dom'
/*import Login_Signup from './components/Login_Signup'*/
import Test from './components/Test'
import FullPageTest from './pages/FullPageTest'
import LogIn from './pages/LogIn'
import SignUp from './pages/SignUp'
function App() {

  return (
  <>
 {/* for routing*/}

      <Routes> {/* to switch between routes*/}
        <Route path='/' element={<Test/>}></Route>
        <Route path='/Final' element={<FullPageTest/>}></Route>
        <Route path='/Login' element={<LogIn/>}></Route>
        <Route path='/Signup' element={<SignUp/>}></Route>
      </Routes>

  </> 
  )
}

export default App



