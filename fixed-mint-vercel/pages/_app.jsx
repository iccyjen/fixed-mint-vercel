import "@/styles/globals.css";
import { ThirdwebProvider } from "thirdweb/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient();

export default function App({ Component, pageProps }) {
  return (
    <QueryClientProvider client={queryClient}>
      <ThirdwebProvider>
        <Component {...pageProps} />
      </ThirdwebProvider>
    </QueryClientProvider>
  );
}
