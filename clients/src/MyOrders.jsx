import { useEffect, useState } from 'react'

function MyOrders() {

  const [orders, setOrders] = useState([])

  const userId = localStorage.getItem("userId")

  useEffect(() => {

    const fetchOrders = async () => {

      try {

        if (!userId) return

        const res = await fetch(
          `http://localhost:3000/api/orders/user/${userId}`
        )

        const data = await res.json()
        console.log("DATA RECEIVED:", data)

        console.log("API:", data)

        setOrders(Array.isArray(data.orders) ? data.orders : [])

      } catch (err) {
        console.log(err)
      }
    }

    fetchOrders()

  }, [userId])

  return (
    <div>

      <h1>Mes commandes</h1>

      {Array.isArray(orders) && orders.map((order, i) => (

        <div key={i} style={{ border: "1px solid black", margin: 10 }}>

          <p>Nom: {order?.customerName}</p>
          <p>Téléphone: {order?.phone}</p>
          <p>Adresse: {order?.address}</p>
          <p>Total: {order?.totalPrice} DA</p>

          <h4>Produits:</h4>

          {order?.products?.map((p, index) => (
            <div key={index}>
              {p?.name} - {p?.quantity} x {p?.price}
            </div>
          ))}

        </div>

      ))}

    </div>
  )
}

export default MyOrders