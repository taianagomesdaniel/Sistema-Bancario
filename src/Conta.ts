import { Cliente } from "./Cliente";
import { TipoTransacao, Transacao } from "./Transacao";

export class Conta {
  private _saldo: number = 0;
  private readonly _transacoes: Transacao[] = [];

  constructor(public readonly numero: string) {}

  public getSaldo(): number {
    return this._saldo;
  }

  public depositar(valor: number): boolean {
    if (valor <= 0) return false;

    this._saldo += valor;
    this._transacoes.push(new Transacao(new TipoTransacao("Depósito"), valor));
    return true;
  }

  public sacar(valor: number): boolean {
    if (valor <= 0 || valor > this._saldo) return false;
    
    this._saldo -= valor;
    this._transacoes.push(new Transacao(new TipoTransacao("Saque"), valor));
    return true;
  }

  public transferir(valor: number, contaDestino: Conta): boolean {
  if (this.sacar(valor)) {
    contaDestino.depositar(valor);
    const [tdebito, tcredito] = Transacao.criarTransferencia(valor, this.numero, contaDestino.numero);

    this._transacoes.push(tdebito);
    contaDestino.registrarTransacao(tcredito);
    return true;
  }
  return false;
  }

  private registrarTransacao(transacao: Transacao): void {
    this._transacoes.push(transacao);
  }

  public toJSON() {
    return {
      numero: this.numero,
      saldo: this._saldo,
      transacoes: this._transacoes.map(t => t.toJSON())
    };
  }
}