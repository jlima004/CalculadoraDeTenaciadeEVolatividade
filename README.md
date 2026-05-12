# Calcula Formula Engine

Engine deterministico em Node.js + TypeScript para calcular:

- `volatility_score` (0 a 1)
- `tenacity_score` (0 a 1)

Comportamentos principais:

- aceita dados fisico-quimicos e moleculares opcionais
- ignora valores invalidos (`NaN`, strings nao numericas, vapor pressure negativo)
- rebalanceia pesos dinamicamente quando features faltam
- garante scores finais no intervalo `[0, 1]`

## Requisitos

- Node.js 20+
- npm 10+

## Instalacao

```bash
npm install
```

## Comandos

```bash
npm test
npm run build
```

## Status de qualidade

- `npm test`: valida comportamento do engine (22 testes)
- `npm run build`: valida tipagem com `tsc --noEmit`

## Quickstart

```ts
import { calculateMaterialScores, classifyNote } from './src/engine'

const material = {
  physchem: { molecular_weight: 136.24, vapor_pressure: 200 },
  molecular: { xlogp: 4.5, rotatable_bonds: 1, tpsa: 0 }
}

const scores = calculateMaterialScores(material)
const note = classifyNote(scores.volatility_score)

console.log(scores, note)
```

## Documentacao detalhada

- [API](docs/API.md)
- [Arquitetura](docs/ARQUITETURA.md)
- [Exemplos](docs/EXEMPLOS.md)
- [Validacao](docs/VALIDACAO.md)
