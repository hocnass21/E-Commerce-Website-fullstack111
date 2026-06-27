const mongoose = require("mongoose")

const OrderSchema = new mongoose.Schema({



customerName: {
  type: String,
  required: true
},

phone: {
  type: String,
  required: true
},

address: {
  type: String,
  required: true
},

  products: [
    {
      productId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product"
      },

      sellerId: {
  type: mongoose.Schema.Types.ObjectId,
  ref: "User"
},

      name: String,
      price: Number,
      quantity: Number
    }
  ],

  totalPrice: {
    type: Number,
    default: 0
  },

  status: {
    type: String,
    default: "pending"
  },

  createdAt: {
    type: Date,
    default: Date.now
  }

})

module.exports = mongoose.model("Order", OrderSchema)