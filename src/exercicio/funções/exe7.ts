// 7. Sistema de Eficiência de Combustível
// Crie um programa que ajude um motorista a saber a autonomia do seu carro.
//  Função 1: Recebe a distância percorrida e a quantidade de combustível gasta, retornando
// o consumo médio (km/l).
//  Função 2: Recebe o consumo médio e a capacidade total do tanque, retornando quantos
// quilômetros o carro percorre com o tanque cheio.

function calcularConsumoMedio(distancia: number, combustivel: number): number {
  return distancia / combustivel;
}

function calcularAutonomia(consumoMedio: number, capacidadeTanque: number): number {
  return consumoMedio * capacidadeTanque;
}

function gerarResultado(): string {
  let distancia: number = Number(prompt("Digite a distância percorrida (km):"));
  let combustivel: number = Number(prompt("Digite o combustível gasto (litros):"));
  let capacidadeTanque: number = Number(prompt("Digite a capacidade do tanque (litros):"));

  let consumoMedio: number = calcularConsumoMedio(distancia, combustivel);
  let autonomia: number = calcularAutonomia(consumoMedio, capacidadeTanque);

  let resultado: string = "";

  resultado += `Distância percorrida: ${distancia} km\n`;
  resultado += `Combustível gasto: ${combustivel} L\n`;
  resultado += `Consumo médio: ${consumoMedio.toFixed(2)} km/L\n`;
  resultado += `Capacidade do tanque: ${capacidadeTanque} L\n`;
  resultado += `Autonomia do veículo: ${autonomia.toFixed(2)} km\n`;

  return resultado;
}

export function exercicio777(): void {
  let resultado = gerarResultado();
  alert(resultado);
}