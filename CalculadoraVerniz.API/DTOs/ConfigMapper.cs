using CalculadoraVerniz.Core.Models;

namespace CalculadoraVerniz.API.DTOs;

public class ConfigMapper
{
    public static Config Mapper(ConfigRequestDto config)
    {
        return new Config
        {
            ConsumoM2 = config.ConsumoM2,
            ProporcaoVerniz = config.ProporcaoVerniz,
            ProporcaoCatalisador = config.ProporcaoCatalisador
        };
    }
}