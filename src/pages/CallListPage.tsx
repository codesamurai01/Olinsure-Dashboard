import { Chip, MenuItem, TextField, Typography } from '@mui/material'
import { DataGrid, type GridColDef, type GridEventListener } from '@mui/x-data-grid'
import { useEffect, useState } from 'react'
import CallDetailDrawer from '../components/CallDetailDrawer'
import { mockCalls, type CallLog } from '../mock/CallLogs'

const CallListPage = () => {
    const [calls, setCalls] = useState<CallLog[]>([])
    const [filteredCalls, setFilteredCalls] = useState<CallLog[]>([])
    const [search, setSearch] = useState('')
    const [statusFilter, setStatusFilter] = useState('all')
    const [selectedCall, setSelectedCall] = useState<CallLog | null>(null)
    const [drawerOpen, setDrawerOpen] = useState(false)

    useEffect(() => {
        setCalls(mockCalls)
        setFilteredCalls(mockCalls)
    }, [])

    useEffect(() => {
        const lowerSearch = search.toLowerCase()

        const filtered = calls.filter((call) => {
            const matchesSearch =
                call.leadName.toLowerCase().includes(lowerSearch) ||
                call.phone.includes(lowerSearch)

            const matchesStatus =
                statusFilter === 'all' || call.status === statusFilter

            return matchesSearch && matchesStatus
        })

        setFilteredCalls(filtered)
    }, [search, statusFilter, calls])

    const statusColors: Record<CallLog['status'], 'success' | 'warning' | 'error'> = {
        completed: 'success',
        missed: 'warning',
        failed: 'error'
    }

    const columns: GridColDef<CallLog>[] = [
        {
            field: 'leadName',
            headerName: 'Lead Name',
            flex: 1
        },
        {
            field: 'phone',
            headerName: 'Phone Number',
            flex: 1
        },
        {
            field: 'callTime',
            headerName: 'Call Time',
            flex: 1,
            valueGetter: (params: { row: CallLog }) =>
                new Date(params.row.callTime).toLocaleString()
        },
        {
            field: 'duration',
            headerName: 'Duration',
            flex: 1
        },
        {
            field: 'status',
            headerName: 'Status',
            flex: 1,
            renderCell: (params: { row: CallLog }) => (
                <Chip
                    label={params.row.status}
                    color={statusColors[params.row.status]}
                    size="small"
                />
            )
        }
    ]

    const handleRowClick: GridEventListener<'rowClick'> = (params) => {
        setSelectedCall(params.row)
        setDrawerOpen(true)
    }

    return (
        <div className="p-4 space-y-4">
            <Typography variant="h5" fontWeight="bold">
                📞 Call Logs
            </Typography>

            <div className="flex gap-4">
                <TextField
                    label="Search"
                    variant="outlined"
                    size="small"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
                <TextField
                    select
                    label="Status"
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    size="small"
                >
                    <MenuItem value="all">All</MenuItem>
                    <MenuItem value="completed">Completed</MenuItem>
                    <MenuItem value="missed">Missed</MenuItem>
                    <MenuItem value="failed">Failed</MenuItem>
                </TextField>
            </div>

            <div style={{ height: 500 }}>
                <DataGrid<CallLog>
                    rows={filteredCalls}
                    columns={columns}
                    getRowId={(row) => row.id}
                    paginationModel={{ pageSize: 5, page: 0 }}
                    pageSizeOptions={[5, 10, 20]}
                    onRowClick={handleRowClick}
                    disableRowSelectionOnClick
                    sx={{
                        '& .MuiDataGrid-virtualScrollerRenderZone': {
                            minHeight: '200px'
                        },
                        '& .MuiDataGrid-overlay': {
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            height: '100%',
                            fontStyle: 'italic'
                        }
                    }}
                />
            </div>

            <CallDetailDrawer
                callId={selectedCall?.id ?? null}
                open={drawerOpen}
                onClose={() => setDrawerOpen(false)}
            />
        </div>
    )
}

export default CallListPage
