# Sistema Bancário Simplificado - Desafio Lógico POO

Este projeto modela a lógica de um sistema bancário robusto utilizando **TypeScript**. O foco principal é demonstrar o domínio de **Programação Orientada a Objetos (POO)**, garantindo segurança nas transações, encapsulamento rigoroso e integridade dos dados.

## 🚀 Conceitos Aplicados

*   **Encapsulamento Máximo:** O saldo das contas é estritamente privado (`private`), sendo manipulado apenas por métodos validados.
*   **Atomicidade:** Operações de transferência garantem que o débito e o crédito ocorram de forma coordenada.
*   **Composição:** O histórico de transações é intrínseco à existência da conta.
*   **Métodos Estáticos:** Lógica centralizada para criação de registros de transferência.
*   **Segurança na Serialização:** Métodos `toJSON` customizados para evitar a exposição de dados sensíveis (como CPF).

## 🏗️ Arquitetura do Sistema (UML)

O sistema é composto por três entidades principais:

1.  **Cliente:** Gerencia os dados do correntista e sua lista de contas.
2.  **Conta:** Onde reside a lógica de saldo, depósitos, saques e transferências.
3.  **Transacao:** Registro imutável de cada operação financeira.

## 🛠️ Tecnologias

*   [TypeScript](https://www.typescriptlang.org/) - Linguagem base.
*   [tsx](https://github.com/privatenumber/tsx) - Executor rápido para TypeScript.
*   [Node.js](https://nodejs.org/) - Ambiente de execução.

## 📋 Requisitos de Negócio Implementados

- [x] **Validação de Saldo:** Impossibilidade de saques ou transferências superiores ao saldo disponível.
- [x] **Validação de Valores:** Apenas valores positivos são aceitos em depósitos e saques.
- [x] **Histórico Automático:** Cada operação gera automaticamente um registro no extrato.
- [x] **Privacidade:** O atributo `saldo` não possui setter público.

## 🔧 Como Executar

1.  **Instale as dependências:**
    ```bash
    npm install
    ```

2.  **Execute o código de teste:**
    ```bash
    npx tsx index.ts
    ```

3.  **Modo de Desenvolvimento (Watch):**
    ```bash
    npx tsx --watch index.ts
    ```

## 📄 Exemplo de Saída (JSON)

Ao serializar um cliente, o sistema gera uma estrutura organizada e segura:
```json
{
  "cliente": "Maria",
  "contas": [
    {
      "numero": "1001-X",
      "saldo": 650,
      "extrato": [
        { "tipo": "Deposito", "valor": 1000, "data": "2024-..." },
        { "tipo": "Transferencia (Enviada)", "valor": 350, "detalhes": "Para: 2002-Y" }
      ]
    }
  ]
}
