const express = require("express");

const router = express.Router();

const Product = require("../models/Product");

const upload =
  require("../middleware/upload");


// ADD PRODUCT

router.post(
  "/",
  upload.single("image"),

  async (req, res) => {

    try {

      const product =
        await Product.create({

          ...req.body,

          image:
            req.file
              ? `/uploads/${req.file.filename}`
              : "",

        });

      res.json(product);

    } catch (err) {

      console.log(err);

      res.status(500).json({
        msg:"Upload failed",
      });

    }

  }
);


// GET ALL PRODUCTS

router.get(
  "/",
  async (req, res) => {

    try {

      const products =
        await Product.find();

      res.json(products);

    } catch (err) {

      console.log(err);

      res.status(500).json({
        msg:"Server Error",
      });

    }

  }
);


// GET SELLER PRODUCTS

router.get(
  "/seller/:id",
  async (req, res) => {

    try {

      const products =
        await Product.find({

          seller:
            req.params.id,

        });

      res.json(products);

    } catch (err) {

      console.log(err);

    }

  }
);


// DELETE PRODUCT

router.delete(
  "/:id",
  async (req, res) => {

    try {

      await Product.findByIdAndDelete(
        req.params.id
      );

      res.json({
        msg:"Deleted",
      });

    } catch (err) {

      console.log(err);

    }

  }
);


// UPDATE PRODUCT

router.put(
  "/:id",
  async (req, res) => {

    try {

      const {
        price,
        stockStatus,
        reason,
      } = req.body;

      const updated =
        await Product.findByIdAndUpdate(

          req.params.id,

          {
            price,
            stockStatus,
            reason,
          },

          { new:true }

        );

      res.json(updated);

    } catch (err) {

      console.log(err);

    }

  }
);

module.exports = router;