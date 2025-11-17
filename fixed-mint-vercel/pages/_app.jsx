import '../styles/globals.css';
import { ThirdwebProvider } from "@thirdweb-dev/react";

function MyApp({ Component, pageProps }) {
  // Use NEXT_PUBLIC_CHAIN for flexibility
  const chain = process.env.NEXT_PUBLIC_CHAIN || "sepolia";
  return (
    <ThirdwebProvider activeChain={chain}>
      <Component {...pageProps} />
    </ThirdwebProvider>
  );
}

export default MyApp;
