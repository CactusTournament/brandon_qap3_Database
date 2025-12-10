const express = require('express');
const router = express.Router();
const cdController = require('../controllers/cd.controller');

// Route definitions.
router.get('/', cdController.getCds);            // GET all CDs (with query params)
router.post('/', cdController.createCd);         // POST a new CD
router.put('/:id', cdController.updateCd);       // PUT - update CD by ID
router.delete('/:id', cdController.deleteCd);    // DELETE - delete CD by ID

module.exports = router;
