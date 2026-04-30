// 8. Boletim Híbrido
// 1. Crie um array chamado notasSemestre que possa receber number ou a string &quot;N.A&quot; (Não
// Avaliado).
// 2. Insira os valores: 8.5, 10, &quot;N.A&quot;, 7.2.
// 3. Crie uma lógica que percorra o array e:
//  Se for um número, imprima: &quot;Nota: [valor]&quot;.
//  Se for &quot;N.A&quot;, imprima: &quot;O aluno não realizou a prova&quot;.


export function exercicio8888(): void {

  // 1. Array híbrido (number ou string)
  let notasSemestre: (number | string)[] = [];

  // 2. Inserindo valores
  notasSemestre.push(8.5);
  notasSemestre.push(10);
  notasSemestre.push("N.A");
  notasSemestre.push(7.2);

  // 3. Percorrendo e verificando tipos
  let resultado: string = "Boletim do aluno:\n";

  for (let i = 0; i < notasSemestre.length; i++) {

    if (typeof notasSemestre[i] === "number") {
      resultado += `Nota: ${notasSemestre[i]}\n`;
    } else {
      resultado += "O aluno não realizou a prova\n";
    }
  }

  alert(resultado);
}