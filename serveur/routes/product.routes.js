const router = require('express').Router()

const Product = require('../models/product')


// ================= CREATE PRODUCT =================
router.post('/', async (req, res) => {

  try {

    const { userId, name, price, quantity } = req.body

    if (!name || !userId) {
      return res.status(400).json({
        message: 'name and userId required'
      })
    }

    const product = await Product.create({
      userId,
      name,
      price,
      quantity
    })

    res.status(201).json({
      message: 'Product created',
      product
    })

  } catch (err) {

    console.log(err)

    res.status(500).json({
      message: 'Server error'
    })

  }

})

// ================= GET ALL PRODUCTS =================
router.get("/shop", async (req, res) => {

  try {

    const products = await Product.find()

    res.json({ products })

  } catch (err) {

    console.log(err)

    res.status(500).json({
      message: "Server error"
    })

  }

})

// ================= GET PRODUCTS vendeur =================
router.get("/seller", async (req, res) => {
  try {

    const { userId } = req.query

    const products = await Product.find({ userId })

    res.json({ products })

  } catch (err) {

    console.log(err)   // ← IMPORTANT

    res.status(500).json({
      message: "Server error"
    })
  }
})


// ================= DELETE PRODUCT =================
router.delete('/:id', async (req, res) => {
  try {

    console.log("BODY:", req.body)
    console.log("ID:", req.params.id)

    const quantity = Number(req.body?.quantity || 1)

    const product = await Product.findById(req.params.id)

    if (!product) {
      return res.status(404).json({
        message: 'Product not found'
      })
    }

    if (isNaN(quantity) || quantity <= 0) {
      return res.status(400).json({
        message: 'Invalid quantity'
      })
    }

    // 🔻 reduce stock
    product.quantity = product.quantity - quantity

    // ❌ delete if empty
    if (product.quantity <= 0) {
      await Product.findByIdAndDelete(req.params.id)

      return res.json({
        message: 'Product deleted completely'
      })
    }

    await product.save()

    return res.json({
      message: 'Product updated',
      product
    })

  } catch (err) {
    console.log("DELETE ERROR:", err) // 🔥 IMPORTANT
    return res.status(500).json({
      message: 'Server error',
      error: err.message
    })
  }
})


// ================= UPDATE PRODUCT =================
router.put('/:id', async (req, res) => {

  try {

    const { name, price, quantity } = req.body

    const product = await Product.findByIdAndUpdate(
      req.params.id,
      {
        name,
        price,
        quantity
      },
      { new: true } // retourne le produit mis à jour
    )

    if (!product) {
      return res.status(404).json({
        message: 'Product not found'
      })
    }

    res.json({
      message: 'Product updated',
      product
    })

  } catch (err) {

    console.log(err)

    res.status(500).json({
      message: 'Server error'
    })

  }

})

module.exports = router