// 3. Gerador de Lista de Compras Personalizada
// Sua mãe pediu para você fazer uma lista de compras para o supermercado. Ela quer que você possa
// adicionar itens e a quantidade de cada um.
// Crie uma função chamada gerar_lista_compras() que não recebe argumentos. A função deve:
// ● Permitir que o usuário adicione itens à lista(array) até que ele digite &quot;fim&quot;.
// ● Permitir que o usuário apresente todos os itens da lista.
// ● Permitir que o usuário apresente quantos itens há na lista.
// ● Permitir que o usuário remova itens da lista.


function gerarListaCompras(): void {
  let lista: string[] = [];
  let opcao: string = "";

  do {
    opcao = prompt(
      "Escolha uma opção:\n" +
      "1 - Adicionar item\n" +
      "2 - Mostrar lista\n" +
      "3 - Mostrar quantidade de itens\n" +
      "4 - Remover item\n" +
      "5 - Sair"
    ) || "";


    if (opcao === "1") {
      let item: string = prompt("Digite o item (ou 'fim' para parar):") || "";

      while (item.toLowerCase() !== "fim") {
        lista.push(item);
        item = prompt("Digite outro item (ou 'fim' para parar):") || "";
      }
    }

    
    else if (opcao === "2") {
      let resultado: string = "Lista de compras:\n";

      for (let i = 0; i < lista.length; i++) {
        resultado += `${i + 1} - ${lista[i]}\n`;
      }

      alert(resultado);
    }

    
    else if (opcao === "3") {
      alert(`Quantidade de itens na lista: ${lista.length}`);
    }

    
    else if (opcao === "4") {
      let itemRemover: string = prompt("Digite o nome do item para remover:") || "";

      let index: number = lista.indexOf(itemRemover);

      if (index !== -1) {
        lista.splice(index, 1);
        alert("Item removido com sucesso!");
      } else {
        alert("Item não encontrado!");
      }
    }

  } while (opcao !== "5");

  alert("Programa encerrado!");
}

export function exercicio3333(): void {
  gerarListaCompras();
}