'use strict';

const sum = (...args) => {
  let acc = 0;
  for (const val of args) {
    acc += val;
  }
  return acc;
};

module.exports = { sum };
