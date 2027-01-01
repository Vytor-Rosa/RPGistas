const express = require('express');
const router = express.Router();
const sessionHandler = require('./session.handler');

router.post('/', (req, res) => sessionHandler.postSession(req, res));
router.get('/:id', (req, res) => sessionHandler.getSession(req, res));
router.delete('/:id', (req, res) => sessionHandler.deleteSession(req, res));
module.exports = router;