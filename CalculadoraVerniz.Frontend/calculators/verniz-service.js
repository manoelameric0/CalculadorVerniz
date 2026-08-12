export class ResultadoCalculo {
  constructor(AreaTotal, MlTotal, verniz, Catalizador) {
    this.areaTotal = AreaTotal;
    this.mlTotal = MlTotal;
    this.verniz = verniz;
    this.catalizador = Catalizador;
  }
}

// export const Config = {
//     consumoM2 : 80,
//     proporcaoVerniz : 5/6,
//     proporcaoCatalisador : 1/6
    
// }

export class VernizService {

  constructor(){
    this.config = {
      consumoM2 : 80,
    proporcaoVerniz : 5/6,
    proporcaoCatalisador : 1/6
    }
  }

  async CalcularTotais(medidas) {
    const Config = this.config;

    if (!navigator.onLine) {
      return Calcular();
    }

    try {
    const controller = new AbortController();
    const idDoTimer = setTimeout(() => {
      controller.abort();
    }, 5000);

    const response = await fetch("https://calculadora-verniz-api.onrender.com/api/Verniz/calcular", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            medidas: medidas,
            config: Config
        }),
        signal: controller.signal
    });

    clearTimeout(idDoTimer);

    // console.log(response);
    // console.log(response.status);

    // if (!response.ok) {
    //     alert("não funfou");
    //     return;
    // }
    console.log("Calculo-API");
    //console.log(response.json());
    return await response.json();
    
    } catch (error) {
      return Calcular();
    }


    function Calcular(){
      if (medidas == null) {
        alert("Adicione ao menos uma medida.")
      }
      
      let AreaTotal = medidas.reduce((acc, m) => acc + (m.largura * m.altura), 0);
      AreaTotal = AreaTotal / 10000;

      // testando novas config
      // const novosValores = {
      //   consumoM2: 80,
      //   proporcaoVerniz: 4/5,
      //   proporcaoCatalisador: 1/5
      // }
      // atualizarConfig(novosValores);

      let MlTotal = AreaTotal * Config.consumoM2;
      let Verniz = MlTotal * Config.proporcaoVerniz;
      let Catalizador = MlTotal * Config.proporcaoCatalisador;

      medidas.length = 0;

      console.log("Calculo-Local");
      return new ResultadoCalculo(AreaTotal, MlTotal, Verniz, Catalizador);
    }
    
  }

  async atualizarConfig(novosValores){
    this.config.consumoM2 = novosValores.consumoM2 || this.config.consumoM2;

    this.config.proporcaoVerniz = novosValores.proporcaoVerniz || this.config.proporcaoVerniz;

    this.config.proporcaoCatalisador = novosValores.proporcaoCatalisador || this.config.proporcaoCatalisador;

    console.log("Novas configurações aplicadas com sucesso:", this.config);
  }

}

