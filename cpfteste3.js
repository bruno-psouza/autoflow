'use strict';

const readline = require('node:readline/promises');
const { stdin, stdout } = require('node:process');

const FLOWS = Object.freeze({
    proposta: Object.freeze([
        'Iniciar cenário local',
        'Selecionar produto fictício',
        'Usar dados sintéticos (omitidos)',
        'Registrar consentimento fictício',
        'Exigir revisão humana antes de qualquer operação real',
        'Encerrar sem enviar mensagens',
    ]),
    simulacao: Object.freeze([
        'Iniciar cenário local',
        'Selecionar produto fictício',
        'Usar dados sintéticos (omitidos)',
        'Encerrar sem enviar mensagens',
    ]),
});

function getPreview(flowName, endStep = FLOWS[flowName]?.length) {
    const steps = FLOWS[flowName];
    if (!steps) {
        throw new Error('Fluxo inválido.');
    }

    if (!Number.isSafeInteger(endStep) || endStep < 1 || endStep > steps.length) {
        throw new Error(`A etapa deve ser um número entre 1 e ${steps.length}.`);
    }

    return steps.slice(0, endStep);
}

async function main() {
    const terminal = readline.createInterface({ input: stdin, output: stdout });
    const pipedInput = stdin.isTTY ? null : [];

    try {
        if (pipedInput) {
            // Lê a entrada canalizada de uma vez para não perder linhas entre perguntas.
            for await (const line of terminal) {
                pipedInput.push(line);
            }
        }

        let inputIndex = 0;
        const ask = async (prompt) => {
            if (pipedInput) {
                stdout.write(prompt);
                return pipedInput[inputIndex++] ?? '';
            }
            return terminal.question(prompt);
        };

        console.log('Prévia local: nenhum dado pessoal é solicitado e nenhuma mensagem é enviada.');
        console.log('1. Cenário completo');
        console.log('2. Simulação');
        console.log('3. Prévia até uma etapa');

        const option = (await ask('Escolha o cenário: ')).trim();
        let flowName;
        let endStep;

        if (option === '1') {
            flowName = 'proposta';
        } else if (option === '2') {
            flowName = 'simulacao';
        } else if (option === '3') {
            const flowOption = (await ask('Fluxo (1 completo, 2 simulação): ')).trim();
            if (flowOption !== '1' && flowOption !== '2') {
                throw new Error('Opção de fluxo inválida.');
            }
            flowName = flowOption === '1' ? 'proposta' : 'simulacao';

            const stepInput = (await ask('Número da etapa final: ')).trim();
            if (!/^[1-9]\d*$/.test(stepInput)) {
                throw new Error('A etapa deve ser um número inteiro positivo.');
            }
            endStep = Number(stepInput);
        } else {
            throw new Error('Opção inválida.');
        }

        const preview = getPreview(flowName, endStep);
        console.log('\nEtapas previstas:');
        preview.forEach((step, index) => console.log(`${index + 1}. ${step}`));
    } finally {
        terminal.close();
    }
}

if (require.main === module) {
    main().catch((error) => {
        console.error(`Não foi possível gerar a prévia: ${error.message}`);
        process.exitCode = 1;
    });
}

module.exports = { FLOWS, getPreview };
