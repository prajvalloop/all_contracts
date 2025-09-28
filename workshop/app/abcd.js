/**
 * wallet-check.js
 *
 * Usage:
 * 1) Install ethers v6: npm install ethers
 * 2) Set PRIVATE_KEY in env if you plan to call registerBySignature:
 *      export PRIVATE_KEY="your_private_key_here"
 *    (DO NOT paste private keys into shared places)
 * 3) Run:
 *      node wallet-check.js
 */

import { ethers } from "ethers";
import process from "process";

const RPC_URL = "https://forno.celo-sepolia.celo-testnet.org";
const REGISTRY_ADDRESS = "0xAD58a623E047e3F57F9631AfDd32Bc1F3A28325F"; // <<-- replace
// Example wallet to check (you provided this address earlier)
const TARGET_WALLET = "0x5edb03076fCd7347Da720aa2A3E518159Fc51b08".toLowerCase();

const ABI = [
  // minimal ABI for the functions we use
  "function valid_wallet(address) view returns (bool)",
 
];

async function main() {
  

  const provider = new ethers.JsonRpcProvider(RPC_URL);
  const registry = new ethers.Contract(REGISTRY_ADDRESS, ABI, provider);

  // 1) Read-only check
  try {
    const isValid = await registry.valid_wallet(TARGET_WALLET);
    console.log(`valid_wallet(${TARGET_WALLET}) -> ${isValid}`);
  } catch (err) {
    console.error("Error calling valid_wallet:", err);
  }

  // 2) Optional: self-register by signature (wallet signs off-chain, then sends sig to contract)
  // This part requires the signer (private key). We strictly use env var PRIVATE_KEY.
  const PRIVATE_KEY = "0xdb5ff2933091040708e62f6f0dc696290b5513441e38b13aec852f1b0780131f";
  if (!PRIVATE_KEY) {
    console.log("No PRIVATE_KEY provided — skipping registerBySignature step.");
    return;
  }

  // Create signer (this will be the wallet that wants to register itself)
  const signer = new ethers.Wallet(PRIVATE_KEY, provider);
  const signerAddress = await signer.getAddress();
  console.log("Signer address (from PRIVATE_KEY):", signerAddress);

  if (signerAddress.toLowerCase() !== TARGET_WALLET.toLowerCase()) {
    console.warn("WARNING: signer address does not match TARGET_WALLET. If you intend to register TARGET_WALLET, use the matching private key.");
  }

}
main()
