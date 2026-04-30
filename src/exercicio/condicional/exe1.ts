// 1. Crie um programa que leia um número e informe se ele é:
//  Par ou Ímpar
//  Positivo ou Negativo
export function exercicio1():void{
    let numero:number = Number (prompt("Informe um número: "))

        if(numero % 2===0){
            console.log("Par")
        }else{
            console.log("impar") 
        }

        if(numero>0){
            console.log("positivo")
        }else{
            console.log("Negativo")
    
        }

  const imagem = document.getElementById("imagem1") as HTMLImageElement;
  imagem.style.display = "block";

  
}