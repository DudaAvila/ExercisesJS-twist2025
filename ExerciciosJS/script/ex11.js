let altura, alturaTotal; 

altura=parseFloat(prompt("Digite a altura do degrau (em metros):"));
alturaTotal=parseFloat(prompt("Digite a altura que o pedreiro deseja alcançar (em metros):"));

alert(`A quantidade de degraus que ele deverá subir é: ${(alturaTotal/altura)}`)
