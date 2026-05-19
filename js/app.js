





const STRING = document.getElementById("string");
const RESULTADO = document.getElementById("resultado");

function mostrar() {
    let texto = STRING.value;
    let invertido = "";

    for (let i = texto.length - 1; i >= 0; i--) {
        invertido += texto[i];
    }

    RESULTADO.textContent = invertido;
}




//En este programa el usuario/a debe introducir un string y, utilizando un bucle for, el programa debe mostrar el string al revés.