using System;
using CalculadoraVerniz.Core.Models;

namespace CalculadoraVerniz.Core.Services;

public class CalculoVernizService
{
    public ResultadoCalculo CalcularTotais(List<Medida> medidas, Config config)
    {
         if (medidas == null) throw new ArgumentException();
        
        var areaTotal = medidas.Sum(m => m.Area);
        decimal mlTotal = areaTotal * config.ConsumoM2;
        decimal verniz = mlTotal * config.ProporcaoVerniz;
        decimal catalizador = mlTotal * config.ProporcaoCatalisador;

        medidas.Clear();

        return new ResultadoCalculo(areaTotal, mlTotal, verniz, catalizador);

    }
}
