import React from 'react'
import ReactDOM from 'react-dom/client'
import AppRouter from './routes'
import CustomThemeProvider from './theme/themeprovider'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <CustomThemeProvider>
      <AppRouter />
    </CustomThemeProvider>
  </React.StrictMode>
)
