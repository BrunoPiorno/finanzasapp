const express = require('express');
const prisma = require('../lib/prisma');
const auth = require('../middleware/auth');

const router = express.Router();

router.use(auth);

// Get all transactions for current user
router.get('/', async (req, res, next) => {
  try {
    const transactions = await prisma.transaction.findMany({
      where: { userId: req.user.id },
      orderBy: { date: 'desc' },
    });
    res.json(transactions);
  } catch (error) {
    next(error);
  }
});

// Create
router.post('/', async (req, res, next) => {
  try {
    const { description, amount, type, category, date, status } = req.body;

    if (!description || amount == null || !type) {
      return res.status(400).json({ message: 'description, amount and type are required' });
    }

    const transaction = await prisma.transaction.create({
      data: {
        description,
        amount,
        type,
        category,
        date: date ? new Date(date) : undefined,
        status,
        userId: req.user.id,
      },
    });

    res.status(201).json(transaction);
  } catch (error) {
    next(error);
  }
});

// Update
router.put('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const { description, amount, type, category, date, status } = req.body;

    const existing = await prisma.transaction.findFirst({
      where: { id: Number(id), userId: req.user.id },
    });

    if (!existing) {
      return res.status(404).json({ message: 'Transaction not found' });
    }

    const updated = await prisma.transaction.update({
      where: { id: existing.id },
      data: {
        description,
        amount,
        type,
        category,
        date: date ? new Date(date) : undefined,
        status,
      },
    });

    res.json(updated);
  } catch (error) {
    next(error);
  }
});

// Delete
router.delete('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;

    const existing = await prisma.transaction.findFirst({
      where: { id: Number(id), userId: req.user.id },
    });

    if (!existing) {
      return res.status(404).json({ message: 'Transaction not found' });
    }

    await prisma.transaction.delete({ where: { id: existing.id } });

    res.status(204).send();
  } catch (error) {
    next(error);
  }
});

module.exports = router;
