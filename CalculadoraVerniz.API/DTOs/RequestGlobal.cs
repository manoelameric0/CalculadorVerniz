using CalculadoraVerniz.API.DTOs;

namespace CalculadoraVerniz.API.DTO;

public class RequestGlobal
{
    public List<MedidaRequestDto> Medidas { get; set; }

    public ConfigRequestDto Config {get; set;}
}