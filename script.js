//  Elegibilidade para Aposentadoria:
// Solicite ao usuário sua idade e o tempo de contribuição em anos.
// Se a idade for maior ou igual a 65 ou o tempo de contribuição for maior ou igual a 30 anos, 
// exiba "Você pode se aposentar.". Caso contrário, exiba "Você ainda não pode se aposentar."



function clicou()  {

    const idade = document.getElementById("idade").value;
    const contrib = document.getElementById("contrib").value;

    if (idade >= 65 || contrib >= 30) {
        alert("Você pode se aposentar!");
    } else {
        alert("Você ainda não pode se aposentar.");
    }

}  

// Verificação de Usuário e Senha:
// Solicite ao usuário que digite usuário (Seu Nome) e uma senha (Seu Sobrenome 123).
// Verifique se a senha e usuário digitado é igual a definição e encaminha para outra página 
// senão innerHTML abaixo do input da senha informando em vermelho erro de senha e usuário.

function verificar()  {

    const usuario = document.getElementById("usuario").value;
    const senha = document.getElementById("senha").value;

    if (usuario == "user" && senha == 123) {
        window.location.href = "menu_usuairo.html";
    } else {
        mensage.innerHTML = "senha ou uauário errado!";
    }

}


// Calculadora de IMC:
// Peça ao usuário para digitar sua altura e peso.
// Armazene os valores nas variáveis altura e peso.
// Calcule o IMC usando a fórmula imc = peso / (altura * altura).

// Fazer IMC com tabela abaixo:

// Classificação do IMC para adultos:
// Abaixo do peso: Menor que 18,5
// Peso normal: 18,5 a 24,9
// Sobrepeso: 25 a 29,9
// Obesidade grau I: 30 a 34,9
// Obesidade grau II: 35 a 39,9
// Obesidade grau III (mórbida): Maior que 40

function calcular () {

    const altura = document.getElementById("altura").value;
    const peso = document.getElementById("peso").value;

    const imc = peso / (altura * altura);

    if (imc <= 18.5) {
        alert("Abaixo do peso")
    } 
     else if (imc >= 18.6 && imc <= 24.9) {
        alert("Peso normal")
    } 
     else if (imc >= 25 && imc <= 29,9) {
        alert("Sobrepeso")
    }
     else if (imc >= 30 && imc <= 34,9) {
        alert("Obesidade grau I")
    }
     else if (imc >= 35 && imc <= 39,9) {
        alert("Obesidade grau II")
    }
     else {
        alert("Obesidade grau III (mórbida)")
    }
}

