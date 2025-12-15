import {
    Card,
    CardContent,
    Grid,
    Typography,
    Button,
    Stack
} from '@mui/material'
import PhoneIcon from '@mui/icons-material/Phone'
import CallEndIcon from '@mui/icons-material/CallEnd'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import UploadFileIcon from '@mui/icons-material/UploadFile'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { mockCalls, type CallLog } from '../mock/CallLogs'

const DashboardPage = () => {
    const [calls, setCalls] = useState<CallLog[]>([])
    const navigate = useNavigate()

    useEffect(() => {
        setCalls(mockCalls)
    }, [])

    const totalCalls = calls.length
    const completedCalls = calls.filter(c => c.status === 'completed').length
    const failedCalls = calls.filter(c => c.status === 'failed').length
    const missedCalls = calls.filter(c => c.status === 'missed').length

    return (
        <div className="p-4 space-y-6">
            <Typography variant="h4" fontWeight="bold">
                📊 Dashboard Overview
            </Typography>

            <Grid container spacing={3}>
                <Grid item xs={12} sm={6} md={3}>
                    <Card>
                        <CardContent>
                            <div className="flex items-center gap-2">
                                <PhoneIcon color="primary" />
                                <Typography variant="subtitle1">Total Calls</Typography>
                            </div>
                            <Typography variant="h5">{totalCalls}</Typography>
                        </CardContent>
                    </Card>
                </Grid>

                <Grid item xs={12} sm={6} md={3}>
                    <Card>
                        <CardContent>
                            <div className="flex items-center gap-2">
                                <CheckCircleIcon color="success" />
                                <Typography variant="subtitle1">Completed</Typography>
                            </div>
                            <Typography variant="h5">{completedCalls}</Typography>
                        </CardContent>
                    </Card>
                </Grid>

                <Grid item xs={12} sm={6} md={3}>
                    <Card>
                        <CardContent>
                            <div className="flex items-center gap-2">
                                <CallEndIcon color="error" />
                                <Typography variant="subtitle1">Failed</Typography>
                            </div>
                            <Typography variant="h5">{failedCalls}</Typography>
                        </CardContent>
                    </Card>
                </Grid>

                <Grid item xs={12} sm={6} md={3}>
                    <Card>
                        <CardContent>
                            <div className="flex items-center gap-2">
                                <CallEndIcon color="warning" />
                                <Typography variant="subtitle1">Missed</Typography>
                            </div>
                            <Typography variant="h5">{missedCalls}</Typography>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>

            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} mt={4}>
                <Button
                    variant="contained"
                    onClick={() => navigate('/calls')}
                    aria-label="View Call Logs"
                >
                    View Call Logs
                </Button>

                <Button
                    variant="outlined"
                    startIcon={<UploadFileIcon />}
                    onClick={() => navigate('/upload')}
                    aria-label="Upload Knowledge Base"
                >
                    Upload Knowledge Base
                </Button>
            </Stack>
        </div>
    )
}

export default DashboardPage
