import { Conta } from "./Conta";

export class Cliente {
  private _contas: Conta[] = [];

  constructor(public nome: string, private _cpf: string) {}

  public adicionarConta(conta: Conta): void {
    this._contas.push(conta);
  }

  public toJSON(): any {
    return {
      nome: this.nome,
      contas: this._contas.map(c => c.toJSON())
    };
  }
}