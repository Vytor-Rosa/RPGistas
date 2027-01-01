const crud = require('../../crud/index');

async function postCampaign(req, res) {
    const campaignData = req.body;
    return await crud.post(campaignData, 'campaign', res);
}

async function getCampaign(req, res) {
    const campaignId = req.params.id;
    return await crud.get(campaignId, 'campaign', res);
}

async function deleteCampaign(req, res) {
    const campaignId = req.params.id;
    return await crud.deletes(campaignId, 'campaign', res);
}