import { Box, Button, Typography } from '@mui/material'
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline'
import { useNavigate } from 'react-router-dom'

const NotFoundPage = () => {
    const navigate = useNavigate()

    return (
        <Box
            className="p-6 md:p-12"
            display="flex"
            flexDirection="column"
            alignItems="center"
            justifyContent="center"
            height="100vh"
            textAlign="center"
            role="alert"
            aria-label="404 page not found"
        >
            <ErrorOutlineIcon color="error" fontSize="large" aria-hidden="true" />
            <Typography variant="h4" fontWeight="bold" mt={2}>
                404 – Page Not Found
            </Typography>
            <Typography variant="body1" color="text.secondary" maxWidth={600} mt={1}>
                The page you're looking for doesn't exist or has been moved.
            </Typography>

            <Button
                variant="contained"
                onClick={() => navigate('/')}
                sx={{ mt: 4 }}
                aria-label="Go to Home Page"
            >
                Back to Home
            </Button>
        </Box>
    )
}

export default NotFoundPage
