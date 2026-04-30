export function exercicio6666(): void {

  let nomes: string[] = [];

  // a) Entrada de 15 nomes
  for (let i = 0; i < 15; i++) {
    let nome: string = prompt(`Digite o nome da pessoa ${i + 1}:`) || "";
    nomes.push(nome);
  }

  // b) Mostrar nomes digitados
  let listaOriginal: string = "Nomes digitados:\n";

  for (let i = 0; i < nomes.length; i++) {
    listaOriginal += `${i + 1} - ${nomes[i]}\n`;
  }

  alert(listaOriginal);

  // c) Ordenar vetor
  nomes.sort();

  // d) Mostrar nomes ordenados
  let listaOrdenada: string = "Nomes em ordem alfabética:\n";

  for (let i = 0; i < nomes.length; i++) {
    listaOrdenada += `${i + 1} - ${nomes[i]}\n`;
  }

  alert(listaOrdenada);
}