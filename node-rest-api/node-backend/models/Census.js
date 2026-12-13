const mongoose = require('mongoose');

const censusSchema = new mongoose.Schema({
  year: { type: Number, required: true },
  censusTaker: { type: String, required: true, trim: true },
  householdSize: { type: Number, required: true, min: 0 },
  street: { type: String, required: true, trim: true },
  city: { type: String, required: true, trim: true },
  state: { type: String, required: true, trim: true },
  zipCode: { type: String, required: true, trim: true }
});

module.exports = mongoose.model('Census', censusSchema);