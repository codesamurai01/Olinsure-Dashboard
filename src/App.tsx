import Brightness4Icon from '@mui/icons-material/Brightness4'
import Brightness7Icon from '@mui/icons-material/Brightness7'
import { Box, IconButton } from '@mui/material'
import { useContext } from 'react'
import { Outlet } from 'react-router-dom'
import { ColorModeContext } from './theme/ThemeProvider'

const App = () => {
  const colorMode = useContext(ColorModeContext)

  return (
    <Box>
      <header className="flex justify-between p-4 items-center">
        <h1 className="text-lg font-bold">Dashboard</h1>
        <IconButton onClick={colorMode.toggleColorMode} aria-label="Toggle light/dark mode">
          {localStorage.getItem('theme') === 'dark' ? <Brightness7Icon /> : <Brightness4Icon />}
        </IconButton>
      </header>
      <main>
        <Outlet />
      </main>
    </Box>
  )
}

export default App
