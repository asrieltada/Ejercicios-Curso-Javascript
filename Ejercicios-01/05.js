/**
 * 
 * dentro de un array que contiene numeros,devuelve el numero menor y mayor
 */

function getMinMax(arr){
    let min =0;
    let max =0;
    for(let i = 0; i < arr.length; i++){
        if(arr[i] < min){
            min = arr[i];
        }else if(arr[i] > max){
            max = arr[i];
        }
    }
    return [min, max];    
}
console.log(getMinMax([1123,-553,1233,4,5,6,7,8,9,10]));