'use strict';

const seq = (...f) => x =>
  typeof x === 'number'
    ? f.reduceRight((a, g) => g(a), x)
    : seq(...f, x);

module.exports = { seq };
