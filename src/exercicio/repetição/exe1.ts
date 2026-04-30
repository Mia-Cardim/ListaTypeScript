// 1. Crie um programa que peça números até o usuário digitar 0 e mostre:
//  Quantidade de números digitados
//  Soma total

export function exercicio11():void{
    let numero:number = 1 
    let quantidade:number = 0
    let soma:number=0

    while(numero != 0){
        numero= Number(prompt("Digite um número (0 para sair): "));

        if(numero!= 0 ){
           quantidade = quantidade +1;
           soma = soma + numero;

        }
        

    }
    console.log(`Você digitou ${quantidade} numeros. ` )
    console.log(`A soma total foi ${soma}`)


}

