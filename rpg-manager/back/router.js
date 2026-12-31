const express = require('express');
const router = express.Router();

const user = require('../api/user/user.controller');
const character = require('../api/character/character.controller');
const campaign = require('../api/campaign/campaign.controller');
const session = require('../api/session/session.controller');

router.use(express.json());
router.use('/', user);
router.use('/', character);
router.use('/', campaign);
router.use('/', session);

module.exports = router;