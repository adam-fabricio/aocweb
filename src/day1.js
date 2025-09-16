function day1(input) {
  const numbers = input.trim().split("\n").map(Number);
  const soma = numbers.reduce((a, b) => a + b, 0);
  return "Parte 1: " + soma + "\nParte 2: (sua lógica aqui)";
}
