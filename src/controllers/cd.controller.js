/**
 * CD Controller
 * Handles all CRUD operations for CDs using Mongoose
 * Author: Brandon Maloney
 * Date: 2025-12-05
 */

const Cd = require('../models/cd.model');
const validateCd = require("../validators/cd.validator");



// GET all CDs
async function getCds(req, res) {
  try {
    let query = {};
    // Filter by artist, genre, before year
    if (req.query.artist) {
      query.artist = { $regex: req.query.artist, $options: 'i' };
    }
    if (req.query.genre) {
      query.genre = { $regex: req.query.genre, $options: 'i' };
    }
    if (req.query.before) {
      query.year = { $lt: Number(req.query.before) };
    }

    const cds = await Cd.find(query).select(req.query.fields || 'title artist genre year');
    res.json(cds);
  } catch (error) {
    res.status(500).json({ error: 'Error fetching CDs' });
  }
}

// POST a new CD
async function createCd(req, res) {
const { error } = validateCd(req.body);
if (error) {
  return res.status(400).json({ error });
}


  const { title, artist, genre, year } = req.body;
  const newCd = new Cd({ title, artist, genre, year });
  await newCd.save();
  res.status(201).json(newCd);
}

// PUT - Update CD by ID
async function updateCd(req, res) {
const { error } = validateCd(req.body);
if (error) {
  return res.status(400).json({ error });
}

  const { id } = req.params;
  const updatedCd = await Cd.findByIdAndUpdate(id, req.body, { new: true });
  
  if (!updatedCd) {
    return res.status(404).json({ error: 'CD not found' });
  }

  res.json(updatedCd);
}


// DELETE - Delete CD by ID
async function deleteCd(req, res) {
  try {
    const { id } = req.params;

    const deletedCd = await Cd.findByIdAndDelete(id);
    if (!deletedCd) {
      return res.status(404).json({ error: 'CD not found' });
    }
    res.json({ message: 'CD deleted' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete CD' });
  }
}

module.exports = { getCds, createCd, updateCd, deleteCd };
