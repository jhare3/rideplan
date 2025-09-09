// pages/_app.tsx
import type { AppProps } from 'next/app';
import 'bootstrap/dist/css/bootstrap.min.css'; // Bootstrap CSS
import '../styles/globals.css'; // optional custom global styles

function MyApp({ Component, pageProps }: AppProps) {
  return <Component {...pageProps} />;
}

export default MyApp;
