'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { getPreview } = require('./cpfteste3');

test('returns only the requested number of local preview steps', () => {
    assert.deepEqual(getPreview('simulacao', 2), [
        'Iniciar cenário local',
        'Selecionar produto fictício',
    ]);
});

test('rejects unknown flows and out-of-range steps', () => {
    assert.throws(() => getPreview('desconhecido'), /Fluxo inválido/);
    assert.throws(() => getPreview('simulacao', 0), /etapa deve ser um número/);
    assert.throws(() => getPreview('simulacao', 99), /etapa deve ser um número/);
});
