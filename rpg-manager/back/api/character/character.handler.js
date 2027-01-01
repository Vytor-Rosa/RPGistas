const crud = require('../../crud/crud.handler');

async function postCharacter(req, res) {
    const characterData = req.body;
    return await crud.post(characterData, 'character', res);
}

async function getCharacter(req, res) {
    const characterId = req.params.id;
    return await crud.get(characterId, 'character', res);
}

async function deleteCharacter(req, res) {
    const characterId = req.params.id;
    return await crud.deletes(characterId, 'character', res);
}