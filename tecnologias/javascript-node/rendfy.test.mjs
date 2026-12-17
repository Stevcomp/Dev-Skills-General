// Exercício em JavaScript inspirado no Rendfy. Valores monetários em centavos inteiros.
import test from 'node:test';
import assert from 'node:assert/strict';

function carteira(ativos) {
  let custo = 0, renda = 0;
  for (const {total, cotas, porCota} of ativos) {
    if (![total, cotas, porCota].every(n => Number.isSafeInteger(n) && n >= 0))
      throw new RangeError('Use inteiros não negativos');
    custo += total;
    renda += cotas * porCota;
    if (![custo, renda].every(Number.isSafeInteger)) throw new RangeError('Valor fora do limite');
  }
  return {custo, renda, percentual: custo ? 100 * renda / custo : null};
}

const a = {total: 10000, cotas: 10, porCota: 10};
const b = {total: 30000, cotas: 5, porCota: 30};
test('custo total não é preço unitário', () => assert.equal(carteira([a]).custo, 10000));
test('percentual ponderado', () => assert.deepEqual(carteira([a,b]),
  {custo: 40000, renda: 250, percentual: 0.625}));
test('sem base para o percentual', () => assert.equal(carteira([]).percentual, null));
test('rejeita cota negativa', () =>
  assert.throws(() => carteira([{...a, cotas: -1}]), RangeError));
