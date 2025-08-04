let a, b, c; 
var x1, x2; 
a= parseFloat(prompt("coeficiente A : "));

b= parseFloat(prompt("coeficiente B : ")); // B maior que os outro dois números
c= parseFloat(prompt("coeficiente C : "));

x1= ((-b + (b**2 - 4*c*a) **0.5)/2*a); 
x2= ((-b - (b**2 - 4*c*a)**0.5)/2*a); 
alert(`Raízes: ${x1} e ${x2} `); 
