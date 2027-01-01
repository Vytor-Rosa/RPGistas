const crud = require('../../crud/index');

async function getUser(req, res) {
    const userId = req.params.id;
    return await crud.get(userId, 'user', res);
}

async function postUser(req, res) {
    const userData = req.body;
    return await crud.post(userData, 'user', res);
}

async function deleteUser(req, res) {
    const userId = req.params.id;
    return await crud.deletes(userId, 'user', res);
}