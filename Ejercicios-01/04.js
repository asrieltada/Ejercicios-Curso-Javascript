/**
 * 
 * impresion de numeros impares del 1 al 10 
 */
function imprimirImpares(){
    for(let i = 1; i <= 10; i++){
        if(i % 2 !== 0){
            console.log("numero impar: " + i);
        }
          
    }
}

imprimirImpares();