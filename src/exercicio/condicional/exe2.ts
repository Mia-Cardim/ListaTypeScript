// 2. Crie um programa chamado Estações. Este programa deve ler uma data e armazenar na
// variável mês, um número entre 1 e 12, correspondendo a um dos meses do ano. No final,
// você deve imprimir uma mensagem conforme o exemplo: &quot;A estação do ano correspondente
// ao mês 3 é Verão&quot; Considere a estação prevalente para cada mês:
// a) Janeiro (1): Verão
// b) Fevereiro (2): Verão
// c) Março (3): Verão
// d) Abril (4): Outono
// e) Maio (5): Outono
// f) Junho (6): Outono
// g) Julho (7): Inverno
// h) Agosto (8): Inverno
// i) Setembro (9): Inverno
// j) Outubro (10): Primavera
// k) Novembro (11): Primavera
// l) Dezembro (12): Primavera
// 2. Crie um programa que leia o mês e informe a estação do ano

export function exercicio2(): void {

    let mes: number = Number(prompt("Informe o número do mês (1 a 12): "));

    switch (mes) {
        case 1:
        case 2:
        case 3:
            console.log("A estação do ano correspondente ao mês " + mes + " é Verão");
            break;

        case 4:
        case 5:
        case 6:
            console.log("A estação do ano correspondente ao mês " + mes + " é Outono");
            break;

        case 7:
        case 8:
        case 9:
            console.log("A estação do ano correspondente ao mês " + mes + " é Inverno");
            break;

        case 10:
        case 11:
        case 12:
            console.log("A estação do ano correspondente ao mês " + mes + " é Primavera");
            break;

        default:
            console.log("Mês inválido");
    }

    

}
