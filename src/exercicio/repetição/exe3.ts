// 3. Faça um programa que leia nome, horas trabalhadas, salário-hora e sexo de um grupo de
// operários. Ao final de cada solicitação pergunte se o usuário quer continuar ou não o
// programa.
// Calcule e imprima:
// ● Salário total dos funcionários, o maior salário, juntamente com o nome de quem o
// recebeu;
// ● O número de funcionários do sexo masculino e feminino cadastrado;
// ● O percentual de funcionários homens e mulheres cadastrados.

export function exercicio33(): void {
  let totalSalario: number = 0;
  let maiorSalario: number = 0;
  let nomeMaior: string = "";

  let homens: number = 0;
  let mulheres: number = 0;

  let continuar: string = "s";

  while (continuar.toLowerCase() == "s") {
    let nome: string = String(prompt("Digite o nome:"));
    let horas: number = Number(prompt("Digite horas trabalhadas:"));
    let salarioHora: number = Number(prompt("Digite salário por hora:"));
    let sexo: string = String(prompt("Digite sexo (M/F):"));

    let salario: number = horas * salarioHora;

    totalSalario += salario;

    if (salario > maiorSalario) {
      maiorSalario = salario;
      nomeMaior = nome;
    }

    if (sexo.toLowerCase() == "m") {
      homens++;
    } else if (sexo.toLowerCase() == "f") {
      mulheres++;
    }

    continuar = String(prompt("Deseja continuar? (s/n)"));
  }

  let totalFuncionarios: number = homens + mulheres;

  let percHomens: number = (homens / totalFuncionarios) * 100;
  let percMulheres: number = (mulheres / totalFuncionarios) * 100;

  alert(
    `Salário total: R$ ${totalSalario}\n` +
    `Maior salário: R$ ${maiorSalario} - ${nomeMaior}\n` +
    `Homens: ${homens}\n` +
    `Mulheres: ${mulheres}\n` +
    `Percentual Homens: ${percHomens.toFixed(2)}%\n` +
    `Percentual Mulheres: ${percMulheres.toFixed(2)}%`
  );
}