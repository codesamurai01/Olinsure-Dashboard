import { Typography } from '@mui/material';
import { GridOverlay } from '@mui/x-data-grid';

export default function CustomErrorOverlay() {
    return (
        <GridOverlay>
            <Typography color="error" variant="body2" role="alert">
                Something went wrong. Please try again.
            </Typography>
        </GridOverlay>
    );
}
