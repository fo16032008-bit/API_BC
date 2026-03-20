using API_BC.Models;
using Microsoft.AspNetCore.Mvc;

public class CambioController : Controller
{
    private readonly Cotacao _client;

    public CambioController(Cotacao client) // ✅ Injeção automática
    {
        _client = client;
    }

    public async Task<IActionResult> Index()
    {
        var cotacao = await _client.GetCotacaoVendaDia();
        return View(cotacao);
    }
}