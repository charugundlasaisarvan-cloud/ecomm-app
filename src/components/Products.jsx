import Header from './Header'
import Footer from './Footer'
import { useNavigate } from 'react-router-dom'
import mobile from "../images/mobile.png";
import nothing3a from "../images/nothing3a.png";
import iphone from "../images/i.phone 16pro.png";
import googlePixel from "../images/google pixel 9pro.png";
import motorola from "../images/motorola edge 50 pro.png";
import oneplus from "../images/oneplus 13.png";
import xiaomi from "../images/xiaomi 15 ultra.png";
import vivo from "../images/vivo x200 pro.png";

const PRODUCTS = [
  { id: 1, name: 'Samsung Galaxy S24', price: 50000, priceText: 'Rs.50,000', image: mobile },
  { id: 2, name: 'Nothing 3A', price: 50000, priceText: 'Rs.50,000', image: nothing3a },
  { id: 3, name: 'iPhone 16 Pro', price: 129999, priceText: 'Rs.129,999', image: iphone },
  { id: 4, name: 'Google Pixel 9 Pro', price: 99999, priceText: 'Rs.99,999', image: googlePixel },
  { id: 5, name: 'OnePlus 13', price: 59999, priceText: 'Rs.59,999', image: oneplus },
  { id: 6, name: 'Motorola Edge 50 Pro', price: 49999, priceText: 'Rs.49,999', image: motorola },
  { id: 7, name: 'Xiaomi 15 Ultra', price: 89999, priceText: 'Rs.89,999', image: xiaomi },
  { id: 8, name: 'Vivo X200 Pro', price: 69999, priceText: 'Rs.69,999', image: vivo }
];

function Products() {
  const navigate = useNavigate();

  function addToCart(product) {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    
    if (!isLoggedIn) {
      alert('Please login first to add items to cart');
      navigate('/login');
      return;
    }

    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const existing = cart.find((p) => p.id === product.id);
    if (existing) {
      existing.quantity = (existing.quantity || 1) + 1;
    } else {
      cart.push({ ...product, quantity: 1 });
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    navigate('/cart');
  }

  return (
    <>
      <Header />
      <main className="products-page">
        <div className="products">
          {PRODUCTS.map((p) => (
            <div className="product" key={p.id}>
              <img src={p.image} alt={p.name} />
              <h3>{p.name}</h3>
              <p>{p.priceText}</p>
              <button onClick={() => addToCart(p)}>Add to Cart</button>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}

export default Products;