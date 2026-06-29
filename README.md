# Counter — Anchor na Devnet 🟣

Primeiro smart contract na Solana, criado para o bounty do workshop
**"Solana Zero to Hero #2: On-chain na Prática"** (Web3Experts, ministrado por Kaue).

Um programa Anchor simples que implementa um **contador on-chain** com duas instruções:
`initialize` e `increment`.

## Submissão

| Item | Valor |
|------|-------|
| **Program ID (devnet)** | `EVHbqinafg3BNLPv6yn3f4SgQ5bqoQZgveh6rbQfEASB` |
| **Explorer — programa** | https://explorer.solana.com/address/EVHbqinafg3BNLPv6yn3f4SgQ5bqoQZgveh6rbQfEASB?cluster=devnet |
| **Explorer — tx de deploy** | https://explorer.solana.com/tx/Ejm8ZEtvTKfBHM7HJdXhYJkA3QpXU9aebCZQAAMACUPSNwyjftbPLyaRS6eLJNCkZeUjMn4yAVkTuLomeiacUpk?cluster=devnet |
| **Explorer — tx de initialize** | https://explorer.solana.com/tx/2WBiJsdPV9v7p731LW42Mvfu8C4e1Cd1wyriW23SaQNbJcMwqBgSrnZsGMAK1XvJAvCGfKZnpZGHY9wV587bRudr?cluster=devnet |
| **Explorer — tx de increment** | https://explorer.solana.com/tx/4fJXHMw1xzrMyEPpLzWs6aSyjC9XyvHLCZ68jy1ai7m3rK66DGvR72bhtEtjSqbEQ7g6Z3xEZ2ghUxrtApBCxhjW?cluster=devnet |
| **Conta do contador (devnet)** | `CttCocRLBMZ3NLA1xeaeoFWKjQ4ThCVd81ZuWzFb5TPX` |

## O programa

[`programs/counter/src/lib.rs`](programs/counter/src/lib.rs)

```rust
#[account]
#[derive(InitSpace)]
pub struct Counter {
    pub authority: Pubkey, // quem criou o contador
    pub count: u64,        // valor atual
}
```

- **`initialize`** — cria a conta `Counter`, grava a `authority` e zera o `count`.
- **`increment`** — soma 1 ao `count` (com `checked_add` para evitar overflow). Protegido por
  `has_one = authority`, então só a carteira que inicializou pode incrementar.

## Testes

[`tests/counter.ts`](tests/counter.ts) valida o fluxo completo `initialize → increment`:

1. Chama `initialize` e verifica que `count == 0` e `authority` é a carteira.
2. Chama `increment` e verifica que `count == 1`.

Resultado na devnet:

```
  counter
initialize tx: 2WBiJsdPV9v7p731LW42Mvfu8C4e1Cd1wyriW23SaQNbJcMwqBgSrnZsGMAK1XvJAvCGfKZnpZGHY9wV587bRudr
    ✔ inicializa o contador em zero (2096ms)
increment tx: 4fJXHMw1xzrMyEPpLzWs6aSyjC9XyvHLCZ68jy1ai7m3rK66DGvR72bhtEtjSqbEQ7g6Z3xEZ2ghUxrtApBCxhjW
    ✔ incrementa o contador para um (2267ms)

  2 passing (4s)
```

## Como rodar

Pré-requisitos: Rust, Solana CLI 3.x, Anchor 0.31.1, Node 18+ e Yarn.

```bash
# compilar
anchor build

# testar contra a devnet (programa já deployado)
anchor test --skip-build --skip-deploy --skip-local-validator --provider.cluster devnet

# (re)deploy na devnet
anchor deploy --provider.cluster devnet
```

> **Nota sobre o build:** o toolchain SBF do Solana 3.0.1 usa `rustc 1.84.1`, que não
> suporta `edition2024`. O `Cargo.lock` deste repo fixa algumas dependências transitivas
> (`blake3`, `indexmap`, `proc-macro-crate`, `zeroize`, `unicode-segmentation`) em versões
> compatíveis. Mantenha o `Cargo.lock` versionado para builds reprodutíveis.

## Estrutura

```
programs/counter/src/lib.rs   # o programa (initialize + increment)
tests/counter.ts              # teste do fluxo initialize > increment
Anchor.toml                   # configurado para a devnet
```
