// 3. Crie um programa que solicite dois números e simule um menu de uma calculadora:
// 1 - Soma
// 2 - Subtração
// 3 - Multiplicação
// 4 - Divisão
// Use switch...Case

// 3. Crie um programa que solicite dois números e simule um menu de calculadora

export function exercicio3(): void {

    let num1: number = Number(prompt("Informe o primeiro número: "));
    let num2: number = Number(prompt("Informe o segundo número: "));
    let opcao: number = Number(prompt("Escolha a operação:\n1 - Soma\n2 - Subtração\n3 - Multiplicação\n4 - Divisão"));

    switch (opcao) {

        case 1:
            console.log("Resultado: " + (num1 + num2));
            break;

        case 2:
            console.log("Resultado: " + (num1 - num2));
            break;

        case 3:
            console.log("Resultado: " + (num1 * num2));
            break;

        case 4:
            console.log("Resultado: " + (num1 / num2));
            break;

        default:
            console.log("Opção inválida");
    }

}
