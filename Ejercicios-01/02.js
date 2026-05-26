/**
 * 
 * Nombre: Ancho x Alto
 * 8K 7680 X 4320
 * 4K 3840 X 2160
 * WQHD 2560 X 1440
 * FHD 1920 X 1080
 * HD 1280 X 720
 * 
 * 
 */
function resolucion(ancho, alto){
    if(ancho == 7680 && alto == 4320){
        return "La resolución es 8K";
    }else if(ancho == 3840 && alto == 2160){
        return "La resolución es 4K";
    }else if(ancho == 2560 && alto == 1440){
        return "La resolución es WQHD";
    }else if(ancho == 1920 && alto == 1080){
        return "La resolución es FHD";
    }else if(ancho == 1280 && alto == 720){
        return "La resolución es HD";
    }else if(ancho > 1280 && alto < 720){
        return "La resolución es personalizada";
    }
}


console.log(resolucion(1280, 720));