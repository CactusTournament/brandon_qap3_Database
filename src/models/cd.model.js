/**
 * CD Model
 * Defines the structure of a CD document in MongoDB using Mongoose
 * Author: Brandon Maloney
 * Date: 2025-12-05
 */

const mongoose = require('mongoose');

const cdSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  artist: { type: String, required: true, trim: true },
  genre: { type: String, required: true, trim: true },
  year: { type: Number, required: true },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Cd', cdSchema);
