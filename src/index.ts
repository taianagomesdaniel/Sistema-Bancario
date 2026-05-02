import { Cliente } from "./Cliente";
import { Conta } from "./Conta";

// Instanciando
const maria = new Cliente("Maria", "123.456.789-00");
const bob = new Cliente("Bob", "987.654.321-00");
const contaMaria = new Conta("104-100-1");
const contaBob = new Conta("104-200-2");

maria.adicionarConta(contaMaria);
bob.adicionarConta(contaBob);

// Executando Operações
contaMaria.depositar(500);
contaMaria.transferir(150, contaBob);

// Tentativa de saque inválido (Saldo insuficiente)
const saqueSucesso = contaMaria.sacar(1000); 
console.log(`\n ---- Saque Inválido ----`);
console.log(`Saque realizado? ${saqueSucesso ? "Sim" : "Não"}`);
console.log(`Saldo final Maria: ${contaMaria.getSaldo()}`);
console.log(`Saldo final Bob: ${contaBob.getSaldo()}`);

//Tentativa de saque válido
console.log(`\n ---- Saque Válido ----`);
const saqueSucesso2 = contaMaria.sacar(200);  
console.log(`Saque realizado? ${saqueSucesso2 ? "Sim" : "Não"}`);
console.log(`Saldo final Maria: ${contaMaria.getSaldo()}`);
console.log(`Saldo final Bob: ${contaBob.getSaldo()}`);

// Serialização completa
console.log(JSON.stringify(maria.toJSON(), null, 2));
console.log(JSON.stringify(bob.toJSON(), null, 2));