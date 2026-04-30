// 4. Ler dois valores e imprimir uma das três mensagens a seguir:
// ● ‘Números iguais’, caso os números sejam iguais;
// ● ‘Primeiro é maior’, caso o primeiro seja maior que o segundo;
// ● ‘Segundo maior’, caso o segundo seja maior que o primeiro.

// 4. Ler dois valores e comparar

export function exercicio4(): void {

    let num1: number = Number(prompt("Informe o primeiro número: "));
    let num2: number = Number(prompt("Informe o segundo número: "));

    if (num1 == num2) {
        console.log("Números iguais");
    } 
    else if (num1 > num2) {
        console.log("O Primeiro é maior");
    } 
    else {
        console.log("O Segundo maior");
    }

}

