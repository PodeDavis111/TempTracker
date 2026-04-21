const claveApi = "abd4baa801a14d3cbc7145451261404";
const idioma = 'es';
const inpCiudad = document.getElementById('input-ciudad');

async function obtenerClima() {
    const ciudad = inpCiudad.value;
    if(!ciudad){
        alert('Por favor, ingresa una ciudad')
        return;
    }
    function generarLink(){
        const base = "https://api.weatherapi.com/v1/current.json?";
        const parametros = 'q='+ciudad+'&lang='+idioma+'&key='+claveApi;
        return base+parametros;
    }
    const apiClimaActual = generarLink();

    const response = await fetch(apiClimaActual);
    const data = await response.json();
    mostrarClima(data);

}
function mostrarClima(data) {
    document.querySelector('.clima-icono').src = data.current.condition.icon;
    document.querySelector('.clima-texto').innerHTML = data.current.condition.text;
    document.querySelector('.temp').innerHTML = data.current.temp_c + 'ºC';
    document.querySelector('.ciudad').innerHTML = data.location.name;
    document.querySelector('.humedad').innerHTML = data.current.humidity + '%';
    document.querySelector('.viento').innerHTML = data.current.wind_kph + 'km/h';
}