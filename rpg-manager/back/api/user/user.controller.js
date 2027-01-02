const express = require('express');
const router = express.Router();
const campaignHandler = require('./campaign.handler');

router.post('/user', (req, res) => campaignHandler.postCampaign(req, res));
router.get('/:id', (req, res) => campaignHandler.getCampaign(req, res));
router.delete('/:id', (req, res) => campaignHandler.deleteCampaign(req, res));
module.exports = router;''