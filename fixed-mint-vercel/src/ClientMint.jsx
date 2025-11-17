'use client';

import { useState } from 'react';
import { ConnectWallet, Web3Button, useAddress } from "@thirdweb-dev/react";

const CONTRACT = process.env.NEXT_PUBLIC_TW_CONTRACT || "0xf91387e69B21E1914AA5Fc8A40E36C2219cf918c";

export default function ClientMint() {
  const address = useAddress();
  const [qty, setQty] = useState(1);

  return (
    <div style={{ maxWidth: 720, margin: '0 auto', textAlign: 'center' }}>
      <h1 style={{ color: '#ff4fa3', fontSize: 34, marginBottom: 8 }}>Aira Chan — Mint</h1>
      <p style={{ color: '#666' }}>Contract: <code>{CONTRACT}</code></p>

      <div style={{ margin: 16 }}>
        <ConnectWallet />
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', gap: 8, alignItems: 'center', marginBottom: 12 }}>
        <button onClick={() => setQty(Math.max(1, qty - 1))}>-</button>
        <div style={{ minWidth: 48, textAlign: 'center' }}>{qty}</div>
        <button onClick={() => setQty(qty + 1)}>+</button>
      </div>

      <div>
        <Web3Button
          contractAddress={CONTRACT}
          action={async (contract) => {
            // Common claim for Drop / ERC-721 implementations
            if (contract.erc721?.claim) {
              return await contract.erc721.claim(qty);
            }
            // fallback to generic call if available
            return await contract.call?.('claim', [qty]);
          }}
        >
          Mint {qty}
        </Web3Button>
      </div>

      {address && <p style={{ marginTop: 12, color: '#333' }}>Connected: {address}</p>}
    </div>
  );
}
