// 9. Simulador de Aprovação de Crédito
// Uma loja quer automatizar a análise de crédito de clientes.

//  Função solicitar_renda_mensal(): Pede a renda do usuário. Se o valor for negativo ou zero,
// pede novamente até ser válido.
//  Função analisar_credito(renda, valor_parcela): * A parcela não pode ultrapassar 30% da
// renda.
// i. Se a renda for acima de R$ 5.000,00, o cliente ganha um bônus de R$ 500,00 no
// limite final.
// ii. Retorna true para aprovado ou false para negado.

// Função exibir_status(resultado): Imprime &quot;Crédito Aprovado&quot; ou &quot;Crédito Negado&quot;.
// Peça a renda e o valor da parcela que o cliente deseja pagar, processe e mostre o resultado.

function solicitarRendaMensal(): number {
  let renda: number = Number(prompt("Digite sua renda mensal:"));

  while (renda <= 0 || isNaN(renda)) {
    renda = Number(prompt("Valor inválido! Digite uma renda maior que zero:"));
  }

  return renda;
}

function analisarCredito(renda: number, valorParcela: number): boolean {
  let limite: number = renda * 0.30;

  if (renda > 5000) {
    limite += 500;
  }

  if (valorParcela <= limite) {
    return true;
  } else {
    return false;
  }
}

function exibirStatus(resultado: boolean): string {
  if (resultado) {
    return "Crédito Aprovado";
  } else {
    return "Crédito Negado";
  }
}

export function exercicio999(): void {
  let renda: number = solicitarRendaMensal();

  let parcela: number = Number(prompt("Digite o valor da parcela desejada:"));

  let resultado: boolean = analisarCredito(renda, parcela);

  let mensagem: string = exibirStatus(resultado);

  alert(mensagem);
}