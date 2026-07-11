document.getElementById('buscarBtn').addEventListener('click', buscarClima);

// Permite buscar ao apertar "Enter" no input
document.getElementById('cidadeInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') buscarClima();
});

async function buscarClima() {
    const cidade = document.getElementById('cidadeInput').value.trim();
    if (!cidade) return alert('Por favor, digite o nome de uma cidade.');

    try {
        // Passo 1: Buscar latitude e longitude do nome da cidade
        const geocodingUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cidade)}&count=1&language=pt&format=json`;
        const geoResponse = await fetch(geocodingUrl);
        const geoData = await geoResponse.json();

        if (!geoData.results || geoData.results.length === 0) {
            return alert('Cidade não encontrada. Tente sem acentos se falhar.');
        }

        const { latitude, longitude, name, admin1 } = geoData.results[0];

        // Passo 2: Buscar a temperatura atual usando as coordenadas obtidas
        const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`;
        const weatherResponse = await fetch(weatherUrl);
        const weatherData = await weatherResponse.json();

        const temperatura = weatherData.current_weather.temperature;

        // Passo 3: Atualizar a tela com os dados recebidos
        document.getElementById('nomeCidade').innerText = `${name}, ${admin1 || ''}`;
        document.getElementById('temperatura').innerText = temperatura;
        
        // Mostra o container de resultados tirando a classe 'hidden'
        document.getElementById('resultado').classList.remove('hidden');

    } catch (error) {
        console.error('Erro na requisição:', error);
        alert('Erro ao buscar os dados do clima. Tente novamente.');
    }
}