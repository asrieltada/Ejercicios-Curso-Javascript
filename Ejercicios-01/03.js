/**
 * 
 * indice validar que no sea mayor a 0 
 * y que elemento exista en el array
 * 
 */

function getByIndex(arr,index){
    if(index <= 0){
        console.log("El indice no puede ser menor a 0");
        return null;
    }else if(index >= arr.length){
        console.log("El indice no es valido, segun el array entregado");
        return null;
    }else if(index <= arr.length){
        return arr[index];
    }else{
        console.log("Error No se pudo obtener el elemento del array");
        return null;
    }
}

let array = [1,2,3,4,5];
console.log(getByIndex(array, 2));