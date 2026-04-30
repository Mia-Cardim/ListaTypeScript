// 6. Faça um programa para o cálculo de uma folha de pagamento fictício, sabendo que os
// descontos são do Imposto de Renda, que depende do salário bruto (conforme tabela abaixo),
// 3% para o Sindicato, 6% de vale transporte, 8% de vale alimentação, 10% do INSS e o FGTS
// que corresponde a 11% do Salário Bruto, mas não é descontado (é a empresa que deposita).

function calcularFolhaPagamento(valorHora: number, horas: number): string {
  const salarioBruto: number = valorHora * horas;

  let irPercentual: number = 0;

  if (salarioBruto <= 2428.80) {
    irPercentual = 0;
  } else if (salarioBruto <= 2826.65) {
    irPercentual = 7.5;
  } else if (salarioBruto <= 3751.05) {
    irPercentual = 15;
  } else if (salarioBruto <= 4664.68) {
    irPercentual = 22.5;
  } else {
    irPercentual = 27.5;
  }

  const ir: number = salarioBruto * (irPercentual / 100);
  const inss: number = salarioBruto * 0.10;
  const sindicato: number = salarioBruto * 0.03;
  const valeTransporte: number = salarioBruto * 0.06;
  const valeAlimentacao: number = salarioBruto * 0.08;
  const fgts: number = salarioBruto * 0.11;

  const totalDescontos: number =
    ir + inss + sindicato + valeTransporte + valeAlimentacao;

  const salarioLiquido: number = salarioBruto - totalDescontos;

  let resultado: string = "";

  resultado += `Salário Bruto: (${valorHora} * ${horas}) : R$ ${salarioBruto.toFixed(2)}\n`;
  resultado += `(-) IR (${irPercentual}%) : R$ ${ir.toFixed(2)}\n`;
  resultado += `(-) INSS (10%) : R$ ${inss.toFixed(2)}\n`;
  resultado += `(-) SINDICATO (3%) : R$ ${sindicato.toFixed(2)}\n`;
  resultado += `(-) V. TRANSPORTE (6%) : R$ ${valeTransporte.toFixed(2)}\n`;
  resultado += `(-) V. ALIMENTAÇÃO (8%) : R$ ${valeAlimentacao.toFixed(2)}\n`;
  resultado += `FGTS (11%) : R$ ${fgts.toFixed(2)}\n`;
  resultado += `Total de descontos : R$ ${totalDescontos.toFixed(2)}\n`;
  resultado += `Salário Líquido : R$ ${salarioLiquido.toFixed(2)}\n`;

  return resultado;
}

export function exercicio666(): void {
  let valorHora: number = Number(prompt("Digite o valor da hora:"));
  let horas: number = Number(prompt("Digite a quantidade de horas trabalhadas:"));

  let resultado = calcularFolhaPagamento(valorHora, horas);

  alert(resultado);
}