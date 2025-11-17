import dynamic from 'next/dynamic';

const ClientMint = dynamic(() => import('../src/ClientMint'), { ssr: false });

export default function Home() {
  return (
    <main style={{ padding: 40, fontFamily: 'Inter, system-ui, sans-serif' }}>
      <ClientMint />
    </main>
  );
}
