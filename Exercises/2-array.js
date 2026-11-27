'use strict';

const array = () => {
  const data = [];

  const result = (index) => data[index];

  result.push = (value) => data.push(value);
  result.pop = () => data.pop();

  return result;
};

module.exports = { array };
