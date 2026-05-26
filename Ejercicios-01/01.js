function cualEs(a, b){
    if(a>b){
        console.log(a + " es mayor que " + b)
    }else if(a<b){
        console.log(b + " es mayor que " + a)
    }else{        console.log(a + " y " + b + " son iguales")
    }
}
let mayor = cualEsMayor(39,9);
console.log(mayor)