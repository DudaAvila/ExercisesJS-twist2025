let nome, data, ano;
nome=prompt("Digite seu nome:");
data=parseInt(prompt("Digite seu ano de nascimento:"));
ano=parseInt(prompt("Digite o ano atual:"));

alert(`Nome:${nome}\nIdade:${(ano-data)}`);