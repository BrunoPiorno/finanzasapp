const express = require('express');
const prisma = require('../lib/prisma');
const auth = require('../middleware/auth');

const router = express.Router();

router.use(auth);

router.get('/', async (req, res, next) => {
  try {
    const goal = await prisma.goal.findFirst({ where: { userId: req.user.id } });
    res.json(goal);
  } catch (error) {
    next(error);
  }
});

router.post('/', async (req, res, next) => {
  try {
    const { name, cost, initialAssetName, initialAssetAmount, savingsType } = req.body;

    const data = {
      name,
      cost,
      initialAssetName,
      initialAssetAmount,
      savingsType,
      userId: req.user.id,
    };

    const existing = await prisma.goal.findFirst({ where: { userId: req.user.id } });

    if (existing) {
      const updated = await prisma.goal.update({ where: { id: existing.id }, data });
      return res.json(updated);
    }

    const goal = await prisma.goal.create({ data });
    res.status(201).json(goal);
  } catch (error) {
    next(error);
  }
});

router.delete('/', async (req, res, next) => {
  try {
    await prisma.goal.deleteMany({ where: { userId: req.user.id } });
    res.status(204).send();
  } catch (error) {
    next(error);
  }
});

module.exports = router;
