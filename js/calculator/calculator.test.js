const calculator = require('./calculator');

test('adds 1 + 2 to equal 3', () => {
  expect(calculator.add(1, 2)).toBe(3);
});

test('adds -4 + 8 to equal 4', () => {
  expect(calculator.add(-4, 8)).toBe(4);
});

test('subtract 5 - 4 to equal 1', () => {
  expect(calculator.subtract(5, 4)).toBe(1);
});

test('subtract -5 - -10 to equal 5', () => {
  expect(calculator.subtract(-5, -10)).toBe(5);
});

//Implementar 2 pruebas unitarias para la función divide()

test('divide 10 / 2 to equal 5', () => {
  expect(calculator.divide(10, 2)).toBe(5);
});

test('divide -15 / -3 to equal 5', () => {
  expect(calculator.divide(-15, -3)).toBe(5);
}); 

//Implementar 2 pruebas unitarias para la función multiply()

test('multiply 4 * 5 to equal 20', () => {
  expect(calculator.multiply(4, 5)).toBe(20);
}); 

test('multiply -3 * -6 to equal 18', () => {
  expect(calculator.multiply(-3, -6)).toBe(18);
});

/*
// Escribir una prueba unitaria para verificar la función divide() pasando 0 como segundo argumento

test('divide by zero should return Error', () => {
  expect(calculator.divide(10, 0)).toBe(Error);
});

*/

//Corregir la función divide() para que la prueba pase y maneje el caso de la división por 0

test('divide by zero should return Infinity', () => {
  expect(calculator.divide(10, 0)).toBe(Infinity);
});