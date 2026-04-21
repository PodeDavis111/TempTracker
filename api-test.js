const claveApi = "abd4baa801a14d3cbc7145451261404";
const idioma = 'es';
const ciudad ='Huancayo';

function generarLink(){
    const base = "https://api.weatherapi.com/v1/current.json?";
    const parametros = 'q='+ciudad+'&lang='+idioma+'&key='+claveApi;
    return base+parametros;
}

const apiClimaActual = generarLink();

const response = await fetch(apiClimaActual);
let data = await response.json();

console.log(data.current.condition);

