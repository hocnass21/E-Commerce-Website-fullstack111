import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'

import Register from './Register'
import Login from './Login'
import Dashboard from './Dashboard'
import Shop from './shop'
import Cart from './Cart'
import MyOrders from './MyOrders'
import SellerOrders from './SellerOrders'
import PrivateRoute from "./routes/PrivateRoute"



function Home() {
  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg,#0f172a,#1e293b)",
      color: "white",
      fontFamily: "Arial"
    }}>

      {/* ================= NAVBAR ================= */}
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "20px 40px",
        background: "rgba(255,255,255,0.05)",
        backdropFilter: "blur(10px)"
      }}>

        <h2 style={{ margin: 0 }}>🛒 MyShop</h2>

        <div style={{
          display: "flex",
          gap: "10px",
          flexWrap: "wrap"
        }}>

          <Link style={linkStyle} to="/">Home</Link>
          <Link style={linkStyle} to="/login">Login</Link>
          <Link style={linkStyle} to="/register">Register</Link>
          <Link style={linkStyle} to="/shop">Shop</Link>
          <Link style={linkStyle} to="/cart">Cart</Link>
          {/*<Link style={linkStyle} to="/seller-orders">Commandes reçues</Link>*/}

        </div>
      </div>

      {/* ================= HERO ================= */}
      <div style={{
        textAlign: "center",
        padding: "120px 20px"
      }}>

        <h1 style={{
          fontSize: "55px",
          marginBottom: "10px"
        }}>
          Welcome to MyShop 🚀
        </h1>

        <p style={{
          color: "#cbd5e1",
          fontSize: "18px"
        }}>
          Buy, sell and manage your products easily with MERN stack
        </p>

        <div style={{ marginTop: "30px" }}>

          <Link to="/shop" style={btnPrimary}>
            Start Shopping
          </Link>

          <Link to="/login" style={btnSecondary}>
            Login
          </Link>

        </div>

      </div>

    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={ <PrivateRoute> <Dashboard /> </PrivateRoute> }/>

        <Route path="/shop" element={<Shop />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/my-orders" element={<MyOrders />} />
        <Route path="/seller-orders" element={<SellerOrders />}
/>


      </Routes>
    </BrowserRouter>
  )
}

export default App

const linkStyle = {
  color: "white",
  textDecoration: "none",
  padding: "8px 12px",
  borderRadius: "8px",
  background: "rgba(255,255,255,0.08)"
}

const btnPrimary = {
  marginRight: "10px",
  padding: "12px 22px",
  background: "#3b82f6",
  color: "white",
  textDecoration: "none",
  borderRadius: "10px",
  fontWeight: "bold"
}

const btnSecondary = {
  padding: "12px 22px",
  background: "#10b981",
  color: "white",
  textDecoration: "none",
  borderRadius: "10px",
  fontWeight: "bold"
}