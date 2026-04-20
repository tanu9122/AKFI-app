import  LoginScreen from "./page/Login"
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { RegisterScreen } from "./page/Register";
const App = () => {
  return (
    <>
    <Router>
      <Routes>
        <Route path="/" element={<LoginScreen />} />
        <Route path="/register" element={<RegisterScreen/>} />
        {/* <Route path="/dashboard" element={<DashboardScreen />} /> */}
      </Routes>
    </Router>
     

   
   </>
  )
}

export default App
