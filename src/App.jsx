import ProductList from "./components/ProductList.jsx";
import Cart from "./components/Cart.jsx";

function App() {
  return (
 <div className="container">
      <h1>Заказ продуктов</h1>
      <div className="layout">
        <ProductList />
        <Cart />
      </div>
    </div>
  )
}
export default App