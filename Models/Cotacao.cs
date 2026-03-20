using System.Text.Json;

namespace API_BC.Models
{
    public class Cotacao
    {
        private readonly HttpClient _httpClient;
        private const string BASE_URL = "https://olinda.bcb.gov.br/olinda/servico/PTAX/versao/v1/odata";

        public Cotacao(HttpClient httpClient)
        {
            _httpClient = httpClient;
        }
        public async Task<decimal?> GetCotacaoVendaDia()
        {
            var data = DateTime.Today.ToString("MM-dd-yyyy");
            var url = $"CotacaoDolarDia(dataCotacao=@dataCotacao)?@dataCotacao='{data}'&$top=1&$format=json";

            var response = await _httpClient.GetAsync(url);
            response.EnsureSuccessStatusCode();
            var json = await response.Content.ReadAsStringAsync();

            using var doc = JsonDocument.Parse(json);
            var value = doc.RootElement.GetProperty("value");

            if (value.GetArrayLength() == 0) return null;

            return value[0].GetProperty("cotacaoVenda").GetDecimal();
        }
    }
 }
