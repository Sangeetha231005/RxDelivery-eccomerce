const express = require('express');
const router = express.Router();
const Medicine = require('../models/Medicine');

// Search route
router.get('/search', async (req, res) => {
  try {
    const query = req.query.q || '';

    const medicines = await Medicine.find({
      $or: [
        { Medicine_Name: { $regex: query, $options: 'i' } },
        { Uses: { $regex: query, $options: 'i' } },
        { Manufacturer: { $regex: query, $options: 'i' } }
      ]
    });

    res.json(medicines);
  } catch (err) {
    console.error('Search error:', err);
    res.status(500).json({ message: 'Server Error' });
  }
});

// Get product by ID route
router.get('/:id', async (req, res) => {
  try {
    const medicineId = req.params.id;

    if (!medicineId.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({ message: 'Invalid product ID format' });
    }

    const product = await Medicine.findById(medicineId);

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.json(product);
  } catch (err) {
    console.error('Error fetching product by ID:', err);
    res.status(500).json({ message: 'Server Error' });
  }
});

module.exports = router;
