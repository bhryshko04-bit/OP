'use strict';

const compose = (...fns) => {
  const handlers = [];
  const composed = (x) => {
    let acc = x;
    try {
      for (let i = fns.length - 1; i >= 0; i--) {
        acc = fns[i](acc);
      }
      return acc;
    } catch (error) {
      for (const handler of handlers) {
        handler(error);
      }
      return undefined;
    }
  };

  composed.on = (name, handler) => {
    if (name === 'error' && typeof handler === 'function') {
      handlers.push(handler);
    }
  };

  return composed;
};

module.exports = { compose };