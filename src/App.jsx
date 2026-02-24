import { BrowserRouter, Routes, Route, HashRouter } from "react-router-dom"
import Home from "./components/Home"
import Products from "./components/Products"
import Cart from "./components/Cart"
import "./components/Styles.css"
import Login from "./components/Login"

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/login" element={<Login />}/>
      </Routes>
    </HashRouter>
  )
} 
 
export default App