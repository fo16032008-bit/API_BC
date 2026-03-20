// Configuração da API
const API_URL = '/api/cambio'; // Ajuste conforme sua rota

// Carregar cotação ao iniciar
document.addEventListener('DOMContentLoaded', async () => {
    await carregarCotacao();
});

// Buscar cotação do dia
async function carregarCotacao() {
    try {
        const response = await fetch(`${API_URL}/cotacao`);
        const data = await response.json();

        document.getElementById('cotacaoAtual').textContent =
            `R$ ${data.cotacaoVenda.toFixed(4)}`;
        document.getElementById('dataCotacao').textContent =
            formatarData(data.data);
    } catch (error) {
        document.getElementById('cotacaoAtual').textContent = 'Erro ao carregar';
        console.error('Erro:', error);
    }
}

// Converter valor
async function converter() {
    const valorDolar = parseFloat(document.getElementById('valorDolar').value);

    if (isNaN(valorDolar) || valorDolar <= 0) {
        alert('Por favor, digite um valor válido');
        return;
    }

    try {
        const response = await fetch(`${API_URL}/converter`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ valorDolar: valorDolar })
        });

        const data = await response.json();

        document.getElementById('valorReal').value =
            data.valorReal.toLocaleString('pt-BR', {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
            });
    } catch (error) {
        alert('Erro na conversão. Tente novamente.');
        console.error('Erro:', error);
    }
}

// Formatar data
function formatarData(dataString) {
    const data = new Date(dataString);
    return data.toLocaleDateString('pt-BR');
}

// Permitir Enter no input
document.getElementById('valorDolar')?.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') converter();
});