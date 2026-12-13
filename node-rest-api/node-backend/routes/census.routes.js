const express = require('express');
const Census = require('../models/Census');

const router = express.Router();

router.get('/', async (_req, res, next) => {
  try {
    const records = await Census.find().lean();
    res.json(records);
  } catch (error) {
    next(error);
  }
});

router.post('/', async (req, res, next) => {
  try {
    const { year, censusTaker, householdSize, street, city, state, zipCode } = req.body;

    const record = await Census.create({
      year, censusTaker, householdSize, street, city, state, zipCode
    });

    res.status(201).json(record);
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: error.message });
    }

    next(error);
  }
});

router.patch('/:id', async (req, res, next) => {
  const editableFields = [
    'year', 'censusTaker', 'householdSize',
    'street', 'city', 'state', 'zipCode'
  ];

  try {
    const record = await Census.findById(req.params.id);

    if (!record) {
      return res.status(404).json({ message: 'Census record not found.' });
    }

    for (const field of editableFields) {
      if (Object.hasOwn(req.body, field)) {
        record.set(field, req.body[field]);
      }
    }

    await record.save();
    res.json(record);
  } catch (error) {
    if (error.name === 'ValidationError' || error.name === 'CastError') {
      return res.status(400).json({ message: error.message });
    }

    next(error);
  }
});

router.delete('/:id', async (req, res, next) => {
  try {
    const record = await Census.findByIdAndDelete(req.params.id);

    if (!record) {
      return res.status(404).json({ message: 'Census record not found.' });
    }

    return res.status(204).end();
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(400).json({ message: 'Invalid Census record ID.' });
    }

    next(error);
  }
});

module.exports = router;