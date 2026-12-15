'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { getPreview } = require('./cpfteste3');

test('retorna somente a quantidade solicitada de etapas da prévia local', () => {
    assert.deepEqual(getPreview('simulacao', 2), [
        'Iniciar cenário local',
        'Selecionar produto fictício',
    ]);
});

test('rejeita fluxos desconhecidos e etapas fora do intervalo', () => {
    assert.throws(() => getPreview('desconhecido'), /Fluxo inválido/);
    assert.throws(() => getPreview('simulacao', 0), /etapa deve ser um número/);
    assert.throws(() => getPreview('simulacao', 99), /etapa deve ser um número/);
});
