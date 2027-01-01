const crud = require('../../crud/index');

async function postSession(req, res) {
    const sessionData = req.body;
    return await crud.post(sessionData, 'session', res);
}

async function getSession(req, res) {
    const sessionId = req.params.id;
    return await crud.get(sessionId, 'session', res);
}

async function deleteSession(req, res) {
    const sessionId = req.params.id;
    return await crud.deletes(sessionId, 'session', res);
}