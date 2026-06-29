import * as anchor from "@coral-xyz/anchor";
import { Program } from "@coral-xyz/anchor";
import { Counter } from "../target/types/counter";
import { assert } from "chai";

describe("counter", () => {
  // Usa o provider configurado em Anchor.toml (devnet ou localnet).
  const provider = anchor.AnchorProvider.env();
  anchor.setProvider(provider);

  const program = anchor.workspace.counter as Program<Counter>;

  // Cada execucao usa uma conta nova para o contador.
  const counter = anchor.web3.Keypair.generate();

  it("inicializa o contador em zero", async () => {
    const tx = await program.methods
      .initialize()
      .accounts({
        counter: counter.publicKey,
        authority: provider.wallet.publicKey,
      })
      .signers([counter])
      .rpc();

    console.log("initialize tx:", tx);

    const account = await program.account.counter.fetch(counter.publicKey);
    assert.strictEqual(account.count.toNumber(), 0, "count deve comecar em 0");
    assert.ok(
      account.authority.equals(provider.wallet.publicKey),
      "authority deve ser a carteira que inicializou"
    );
  });

  it("incrementa o contador para um", async () => {
    const tx = await program.methods
      .increment()
      .accounts({
        counter: counter.publicKey,
        authority: provider.wallet.publicKey,
      })
      .rpc();

    console.log("increment tx:", tx);

    const account = await program.account.counter.fetch(counter.publicKey);
    assert.strictEqual(account.count.toNumber(), 1, "count deve ser 1 apos increment");
  });
});
