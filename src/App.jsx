import { Routes, Route } from "react-router-dom";
import BasketCart from "./components/basketCart";
import Product from "./components/products";
import "./App.css"

function App() {
  return (
    <div className="App">
      <h1>Alışveriş Listem</h1>
      <Routes>
        <Route path="/" element={<Product />}></Route>
        <Route path="/basket" element={<BasketCart />}></Route>
      </Routes>
    </div>
  );
}

export default App;
