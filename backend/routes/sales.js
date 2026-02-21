const express = require('express');
const Sale = require('../models/Sale');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// Get all sales
router.get('/', authMiddleware, async (req, res) => {
  try {
    const sales = await Sale.find().populate('customerId').populate('createdBy', 'email');
    res.json(sales);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get single sale
router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const sale = await Sale.findById(req.params.id).populate('customerId').populate('createdBy', 'email');
    if (!sale) {
      return res.status(404).json({ error: 'Sale not found' });
    }
    res.json(sale);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create sale
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { customerId, items, subtotal, discount, gst, total, paymentMethod } = req.body;
    
    if (!items || !total) {
      return res.status(400).json({ error: 'Items and total are required' });
    }

    const sale = new Sale({
      customerId,
      items,
      subtotal,
      discount,
      gst,
      total,
      paymentMethod,
      createdBy: req.userId,
    });
    await sale.save();
    res.status(201).json(sale);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update sale
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const sale = await Sale.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!sale) {
      return res.status(404).json({ error: 'Sale not found' });
    }
    res.json(sale);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete sale
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const sale = await Sale.findByIdAndDelete(req.params.id);
    if (!sale) {
      return res.status(404).json({ error: 'Sale not found' });
    }
    res.json({ success: true, message: 'Sale deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
