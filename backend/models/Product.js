const mongoose =
  require("mongoose");

const productSchema =
  new mongoose.Schema({

    name:String,

    price:Number,

    description:String,

    category:String,

    image:String,

    seller:{
      type:
        mongoose.Schema.Types.ObjectId,

      ref:"User",
    },

    // STOCK STATUS

    stockStatus:{
      type:String,

      default:"in_stock",
    },

    // OPTIONAL NOTE

    reason:{
      type:String,
    },

  },

  {
    timestamps:true,
  }

);

module.exports =
  mongoose.model(
    "Product",
    productSchema
  );