const express = require("express")
const router = express.Router()

const Order = require("../models/Order")
const Product = require("../models/Product")

// 🟢 CREATE ORDER (client checkout)
router.post("/", async (req, res) => {
  console.log("ORDER ROUTES LOADED")
  try {

    const {
      
      customerName,
      phone,
      address,
      products
    } = req.body

    if (!products || products.length === 0) {
      return res.status(400).json({
        message: "Cart is empty"
      })
    }

    let totalPrice = 0
    const orderProducts = []

    // 🔥 construire les produits + sellerId
    for (const item of products) {

      const product = await Product.findById(item.productId)

      if (!product) {
        return res.status(404).json({
          message: "Product not found"
        })
      }

      const newItem = {
        productId: product._id,
        sellerId: product.userId,   // 👈 IMPORTANT
        name: product.name,
        price: product.price,
        quantity: item.quantity
      }

      orderProducts.push(newItem)

      totalPrice += product.price * item.quantity
    }

    // 🧾 créer order (SANS userId)
    const order = await Order.create({
      
      customerName,
      phone,
      address,
      products: orderProducts,
      totalPrice
    })

    // 📉 diminuer stock
    for (const item of orderProducts) {
      await Product.findByIdAndUpdate(
        item.productId,
        {
          $inc: { quantity: -item.quantity }
        }
      )
    }

    res.status(201).json({
      message: "Order created successfully",
      order
    })

  } catch (err) {
    console.log(err)
    res.status(500).json({
      message: "Server error"
    })
  }
})


// ================= GET ORDERS OF SELLER =================
router.get("/seller/:sellerId", async (req, res) => {
  try {
console.log("sellerId reçu =", req.params.sellerId)
    const orders = await Order.find({
      "products.sellerId": req.params.sellerId
      
    })

    console.log(
  "Premier produit =",
  JSON.stringify(orders[0]?.products[0], null, 2)
)

    const filteredOrders = orders
  .map(order => ({
    ...order.toObject(),
    products: order.products.filter(
      product =>
        product.sellerId &&
        product.sellerId.toString() === req.params.sellerId
    )
  }))
  .filter(order => order.products.length > 0)

console.log("nombre de commandes =", orders.length)
    
    res.json({ orders: filteredOrders })

  } catch (err) {
    console.log(err)
    res.status(500).json({ message: "Server error" })
  }
})


// ================= GET ORDERS OF CUSTOMER =================
/*router.get("/user/:userId", async (req, res) => {
  try {

    const { userId } = req.params

    const orders = await Order.find({
      userId: userId
    })

    res.json({ orders })

  } catch (err) {
    res.status(500).json({ message: "Server error" })
  }
})*/

module.exports = router