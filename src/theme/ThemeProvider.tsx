import {
    createTheme,
    CssBaseline,
    ThemeProvider,
    useMediaQuery
} from '@mui/material'
import React, { type ReactNode, useEffect, useMemo, useState } from 'react'


export const ColorModeContext = React.createContext({ toggleColorMode: () => { } })

const CustomThemeProvider = ({ children }: { children: ReactNode }) => {
    const prefersDarkMode = useMediaQuery('(prefers-color-scheme: dark)')
    const [mode, setMode] = useState<'light' | 'dark'>('light')

    useEffect(() => {
        const storedMode = localStorage.getItem('theme') as 'light' | 'dark' | null
        if (storedMode) setMode(storedMode)
        else setMode(prefersDarkMode ? 'dark' : 'light')
    }, [prefersDarkMode])

    const colorMode = useMemo(
        () => ({
            toggleColorMode: () => {
                setMode((prev) => {
                    const next = prev === 'light' ? 'dark' : 'light'
                    localStorage.setItem('theme', next)
                    return next
                })
            }
        }),
        []
    )

    const theme = useMemo(() => createTheme({ palette: { mode } }), [mode])

    return (
        <ColorModeContext.Provider value={colorMode}>
            <ThemeProvider theme={theme}>
                <CssBaseline />
                {children}
            </ThemeProvider>
        </ColorModeContext.Provider>
    )
}

export default CustomThemeProvider
