import type { AppProps, AppContext } from 'next/app';
import { trpc } from '@/shared/api';
import { SessionProvider, getSession } from 'next-auth/react';
import { Header } from '@/widgets/header';
import '@/app/global.css';

function App({ Component, pageProps }: AppProps) {
  return (
    <SessionProvider session={pageProps.session}>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 mt-10 mx-auto w-full max-w-4xl">
          <Component {...pageProps} />
        </main>
      </div>
    </SessionProvider>
  );
}

App.getInitialProps = async (ctx: AppContext) => {
  return {
    pageProps: {
      session: await getSession(ctx.ctx)
    }
  };
};

export default trpc.withTRPC(App);
