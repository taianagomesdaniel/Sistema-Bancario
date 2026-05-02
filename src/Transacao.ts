import { Conta } from "./Conta";

export class TipoTransacao {
  constructor(
    public nome:
      | "Depósito"
      | "Saque"
      | "Transferência_entrada"
      | "Transferência_saida",
  ) {}
}

export class Transacao {
  public readonly data: Date;

  constructor(
    public readonly tipo: TipoTransacao,
    public readonly valor: number,
    public readonly descricao: string = "",
  ) {
    this.data = new Date();
  }

  public static criarTransferencia(
    valor: number,
    contaOrigem: string,
    contaDestino: string,
  ): [Transacao, Transacao] {
    const debito = new Transacao(
      new TipoTransacao("Transferência_saida"),
      valor,
      `Para conta: ${contaDestino}`,
    );
    const credito = new Transacao(
      new TipoTransacao("Transferência_entrada"),
      valor,
      `De conta: ${contaOrigem}`,
    );
    return [debito, credito];
  }

  public toJSON() {
    return {
      data: this.data.toISOString(),
      tipo: this.tipo,
      valor: this.valor,
      detalhes: this.descricao,
    };
  }
}
