// 5. Organizador de Tarefas Diárias
// Você quer organizar suas tarefas de casa e da escola para não esquecer nada. Crie uma função
// chamada gerenciar_tarefas() que não receba argumentos. A função deve:
// a) Permitir que o usuário adicione tarefas a um vetor.
// b) Permitir que o usuário marque tarefas como concluídas (removendo-as da lista, por
// exemplo).
// c) Permitir que o usuário exiba todas as tarefas pendentes.
// Utilize um menu interativo com opções (adicionar, concluir, exibir, sair) e um laço while para
// manter o programa rodando até o usuário escolher sair.

export function exercicio5555(): void {

  let tarefas: string[] = [];
  let opcao: string = "";

  while (opcao !== "4") {

    opcao = prompt(
      "=== MENU DE TAREFAS ===\n" +
      "1 - Adicionar tarefa\n" +
      "2 - Concluir tarefa\n" +
      "3 - Exibir tarefas pendentes\n" +
      "4 - Sair\n"
    ) || "";

    
    if (opcao === "1") {
      let tarefa: string = prompt("Digite a tarefa:") || "";
      tarefas.push(tarefa);
      alert("Tarefa adicionada!");
    }

    
    else if (opcao === "2") {
      let tarefaConcluir: string = prompt("Digite a tarefa para concluir:") || "";

      let index: number = tarefas.indexOf(tarefaConcluir);

      if (index !== -1) {
        tarefas.splice(index, 1);
        alert("Tarefa concluída e removida!");
      } else {
        alert("Tarefa não encontrada!");
      }
    }


    else if (opcao === "3") {

      if (tarefas.length === 0) {
        alert("Nenhuma tarefa pendente!");
      } else {
        let resultado: string = "Tarefas pendentes:\n";

        for (let i = 0; i < tarefas.length; i++) {
          resultado += `${i + 1} - ${tarefas[i]}\n`;
        }

        alert(resultado);
      }
    }

  }

  alert("Programa encerrado!");
}