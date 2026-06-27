import { useEffect, useState } from 'react'

function SellerOrders() {

  const [orders, setOrders] = useState([])

  const sellerId = localStorage.getItem("userId")
  console.log("sellerId =", sellerId)

  useEffect(() => {

    const fetchOrders = async () => {

      try {

        const res = await fetch(
          `http://localhost:3000/api/orders/seller/${sellerId}`
        )

        const data = await res.json()

        setOrders(data.orders || [])

      } catch (err) {
        console.log(err)
      }
    }

    fetchOrders()

  }, [sellerId])

  return (
  <div
    style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg,#0f172a,#1e293b)",
      color: "white",
      padding: "40px 20px",
      fontFamily: "Arial, sans-serif"
    }}
  >
    <div
      style={{
        maxWidth: "1000px",
        margin: "0 auto"
      }}
    >
      <h1
        style={{
          textAlign: "center",
          marginBottom: "30px"
        }}
      >
        📦 Commandes reçues
      </h1>

      {orders.length === 0 ? (
        <div
          style={{
            padding: "20px",
            borderRadius: "15px",
            background: "rgba(255,255,255,0.08)",
            textAlign: "center"
          }}
        >
          Aucune commande reçue
        </div>
      ) : (
        orders.map(order => (
          <div
            key={order._id}
            style={{
              background: "rgba(255,255,255,0.08)",
              borderRadius: "18px",
              padding: "20px",
              marginBottom: "20px",
              boxShadow: "0 8px 25px rgba(0,0,0,0.25)"
            }}
          >
            <h3>
              👤 {order.customerName}
            </h3>

            <p>
              📞 {order.phone}
            </p>

            <p>
              📍 {order.address}
            </p>

            <hr
              style={{
                border: "none",
                borderTop: "1px solid rgba(255,255,255,0.15)"
              }}
            />

            <h4>Produits :</h4>

            {order.products.map((product, index) => (
              <div
                key={index}
                style={{
                  padding: "10px",
                  borderRadius: "10px",
                  background: "rgba(255,255,255,0.05)",
                  marginBottom: "10px"
                }}
              >
                <strong>{product.name}</strong>

                <p>
                  Prix : {product.price} DA
                </p>

                <p>
                  Quantité : {product.quantity}
                </p>
              </div>
            ))}
          </div>
        ))
      )}
    </div>
  </div>
)
}

export default SellerOrders