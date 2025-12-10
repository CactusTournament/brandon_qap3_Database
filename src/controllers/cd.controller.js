const Cd = require('../models/cd.model');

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
  try {
    const { title, artist, genre, year } = req.body;
    const newCd = new Cd({ title, artist, genre, year });
    await newCd.save();
    res.status(201).json(newCd);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create CD' });
  }
}

// PUT - Update CD by ID
async function updateCd(req, res) {
  try {
    const { id } = req.params;
    const updateData = req.body;

    const updatedCd = await Cd.findByIdAndUpdate(id, updateData, { new: true });
    if (!updatedCd) {
      return res.status(404).json({ error: 'CD not found' });
    }
    res.json(updatedCd);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update CD' });
  }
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
