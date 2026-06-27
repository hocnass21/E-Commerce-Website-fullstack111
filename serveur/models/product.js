const mongoose = require("mongoose")

const ProductSchema = new mongoose.Schema({

  // vendeur propriétaire
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  name: {
    type: String,
    required: true
  },

  description: {
    type: String,
    default: ""
  },

  price: {
    type: Number,
    required: true
  },

  quantity: {
    type: Number,
    default: 1
  },

  image: {
    type: String,
    default: ""
  },

  createdAt: {
    type: Date,
    default: Date.now
  }

})

module.exports =
  mongoose.models.Product ||
  mongoose.model("Product", ProductSchema)
  