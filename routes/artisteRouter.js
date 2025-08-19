const express = require('express')
const { createArtiste, updateArtiste, getAllArtiste, deleteArtiste, getOneArtiste } = require('../controllers/artisteController');

const router = express.Router();

router.post('/artiste', createArtiste);
router.put('/artiste/:id', updateArtiste);
router.get('/artiste', getAllArtiste);
router.delete('/artiste/:id', deleteArtiste);
router.get('/artiste/:id', getOneArtiste);
module.exports = router;