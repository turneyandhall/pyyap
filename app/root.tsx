import React, { useContext, useEffect } from 'react'
import { withEmotionCache } from '@emotion/react'
import { Box, Center, ChakraProvider, Heading, Text } from '@chakra-ui/react'
import { Theme } from "./styles/theme"
import Site from "./components/site"
import Main from "./components/main"
import Menu from "./components/menu"
import {
  Links,
  Meta,
  Scripts,
  ScrollRestoration,
} from 'react-router'
import type { MetaFunction, LinksFunction } from 'react-router'
import { SITE_TITLE } from './lib/meta'

import { ClientStyleContext } from './context'

export const meta: MetaFunction = () => [{ title: SITE_TITLE }];

export let links: LinksFunction = () => {
  return [
    { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
    { rel: 'preconnect', href: 'https://fonts.gstatic.com' },
    {
      rel: 'stylesheet',
      href: 'https://fonts.googleapis.com/css2?family=DM+Sans:ital,wght@0,400;0,700;1,400;1,700&display=swap'
    },
    {
      rel: 'stylesheet',
      href: 'https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&display=swap'
    }
  ]
}

interface DocumentProps {
  children: React.ReactNode;
}

const Document = withEmotionCache(
  ({ children }: DocumentProps, emotionCache) => {
    const clientStyleData = useContext(ClientStyleContext);

    // Only executed on client
    useEffect(() => {
      // re-link sheet container
      emotionCache.sheet.container = document.head;
      // re-inject tags
      const tags = emotionCache.sheet.tags;
      emotionCache.sheet.flush();
      tags.forEach((tag) => {
        (emotionCache.sheet as any)._insertTag(tag);
      });
      // reset cache to reapply global styles
      clientStyleData?.reset();
    }, []);

    return (
      <html lang="en">
        <head>
          <meta charSet="utf-8" />
          <meta name="viewport" content="width=device-width,initial-scale=1" />
          <Meta />
          <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png"></link>
          <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png"></link>
          <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png"></link>
          <link rel="manifest" href="/site.webmanifest"></link>
          <link rel="mask-icon" href="/safari-pinned-tab.svg" color="#ec2d01"></link>
          <meta name="msapplication-TileColor" content="#da532c"></meta>
          <meta name="theme-color" content="#ffffff"></meta>
          <Links />
          <script
          async
          src={`https://www.googletagmanager.com/gtag/js?id=G-R8J64Z5DQR`}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-R8J64Z5DQR');
            `,
          }}
        />
        </head>
        <body>
          {children}
          <ScrollRestoration />
          <Scripts />
        </body>
      </html>
    );
  }
);

export default function App() {
  return (
    <Document>
      <ChakraProvider theme={Theme}>
        <Site>
          <Menu />
          <Main />
        </Site>
      </ChakraProvider>
    </Document>
  )
}

export function ErrorBoundary() {
  return (
    <Document>
      <ChakraProvider theme={Theme}>
        <Site>
          <Menu />
          <Center h='100vh' bg='pyyap.500' color='white'>
            <Box p='10'>
            {/* <Heading as='h1' size='2xl' fontFamily="DM Serif Display, serif" lineHeight="1.4" fontWeight="400">Pinch Yourself!</Heading> */}
            {/* <Text>There doesn't seem to be anything at this url I'm afraid. Try an option from the menu.</Text> */}
            </Box>
          </Center>
        </Site>
      </ChakraProvider>
    </Document>
  )
}
