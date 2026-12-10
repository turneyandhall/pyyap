import { PassThrough } from 'node:stream'
import { renderToPipeableStream } from 'react-dom/server'
import { CacheProvider } from '@emotion/react'
import createEmotionServer from '@emotion/server/create-instance'
import { ServerRouter } from 'react-router'
import type { EntryContext } from 'react-router'

import createEmotionCache from './createEmotionCache'

export const streamTimeout = 10_000

export default function handleRequest(
  request: Request,
  responseStatusCode: number,
  responseHeaders: Headers,
  routerContext: EntryContext,
) {
  const cache = createEmotionCache()
  const { extractCriticalToChunks, constructStyleTagsFromChunks } =
    createEmotionServer(cache)

  // React Router passes loader data to the browser through Suspense-wrapped
  // inline scripts, which renderToString can't produce (the page would never
  // hydrate). So render with the streaming renderer, wait for everything to
  // finish, then inject the critical Emotion styles into <head> once.
  return new Promise<Response>((resolve, reject) => {
    let didError = false

    const { pipe, abort } = renderToPipeableStream(
      <CacheProvider value={cache}>
        <ServerRouter context={routerContext} url={request.url} />
      </CacheProvider>,
      {
        onAllReady() {
          const body = new PassThrough()
          const chunks: Buffer[] = []
          body.on('data', (chunk: Buffer) => chunks.push(chunk))
          body.on('error', reject)
          body.on('end', () => {
            const html = Buffer.concat(chunks).toString('utf8')
            const styles = constructStyleTagsFromChunks(
              extractCriticalToChunks(html),
            )
            const markup = html.replace('</head>', `${styles}</head>`)

            responseHeaders.set('Content-Type', 'text/html')
            resolve(
              // React's streaming renderer already emits <!DOCTYPE html>
              new Response(markup, {
                status: didError ? 500 : responseStatusCode,
                headers: responseHeaders,
              }),
            )
          })
          pipe(body)
        },
        onShellError(error: unknown) {
          reject(error)
        },
        onError(error: unknown) {
          didError = true
          console.error(error)
        },
      },
    )

    setTimeout(abort, streamTimeout + 1000)
  })
}
