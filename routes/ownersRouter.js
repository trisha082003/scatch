const express = require("express");
const router = express.Router();
const ownerModel = require("../models/owner-model");

if (process.env.NODE_ENV === "development") {
  router.post("/create", async (req, res) => {
    try {
      const owners = await ownerModel.find();

      if (owners.length > 0) {
        return res.status(403).json({
          message: "You don't have permission to create a new owner."
        });
      }

      const { fullname, email, password } = req.body;

      const createdOwner = await ownerModel.create({
        fullname,
        email,
        password,
      });

      return res.status(201).json({
        message: "Owner created successfully",
        owner: createdOwner,
      });
    } catch (error) {
      return res.status(500).json({
        message: "Server error",
        error: error.message,
      });
    }
  });
}

module.exports = router;
