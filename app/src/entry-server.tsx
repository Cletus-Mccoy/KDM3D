/* eslint-disable react-refresh/only-export-components -- build-time entry, not a component module */
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import App from './App.tsx'

export { pages, notFoundMeta, organisationJsonLd, SITE_URL } from './site'

export function render(url: string) {
  return renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
  )
}
