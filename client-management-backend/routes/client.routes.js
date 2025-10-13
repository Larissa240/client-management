const express = require('express');
const router = express.Router();
const clientController = require('../controllers/client.controller');

router.post('/', clientController.create);

router.get('/', clientController.findAll);

router.get('/:id', clientController.findOne);

router.put('/:id', clientController.update);

router.delete('/:id', clientController.delete);

module.exports = router;
