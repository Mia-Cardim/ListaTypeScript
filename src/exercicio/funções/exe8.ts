// 8. Controle de Estoque de Loja (Loop e Relatório)
// Faça um programa que gerencie a entrada de produtos em um estoque. O programa deve solicitar o
// preço unitário do produto e a quantidade comprada.
//  Crie uma função que recebe preço e quantidade. Se a quantidade for maior que 10 unidades,
// aplica 5% de desconto sobre o valor total daquele item. Retorna o valor final.
//  O programa deve repetir a solicitação até que o preço informado seja zero.
//  Ao encerrar, exiba o total geral investido no estoque e a média de preço dos produtos
// cadastrados.

function calcularValorFinal(preco: number, quantidade: number): number {
  let total: number = preco * quantidade;

  if (quantidade > 10) {
    total = total - (total * 0.05);
  }

  return total;
}

function gerarRelatorioEstoque(): string {
  let totalGeral: number = 0;
  let somaPrecos: number = 0;
  let contadorProdutos: number = 0;

  while (true) {
    let preco: number = Number(prompt("Digite o preço do produto (0 para sair):"));

    if (preco === 0) {
      break;
    }

    let quantidade: number = Number(prompt("Digite a quantidade comprada:"));

    let valorFinal: number = calcularValorFinal(preco, quantidade);

    totalGeral += valorFinal;
    somaPrecos += preco;
    contadorProdutos++;
  }

  let mediaPreco: number = contadorProdutos > 0 ? somaPrecos / contadorProdutos : 0;

  let resultado: string = "";

  resultado += `Total investido no estoque: R$ ${totalGeral.toFixed(2)}\n`;
  resultado += `Média de preço dos produtos: R$ ${mediaPreco.toFixed(2)}\n`;

  return resultado;
}

export function exercicio888(): void {
  let resultado: string = gerarRelatorioEstoque();
  alert(resultado);
}