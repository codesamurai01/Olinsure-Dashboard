import { Button } from '@mui/material'
import { DataGrid, type GridColDef } from '@mui/x-data-grid'
import * as Papa from 'papaparse'
import { useState } from 'react'
import * as XLSX from 'xlsx'

type Lead = {
    id: number
    name: string
    email: string
    phone: string
}

const UploadPage = () => {
    const [leads, setLeads] = useState<Lead[]>([])
    const [errors, setErrors] = useState<string[]>([])
    const [uploading, setUploading] = useState(false)

    const columns: GridColDef[] = [
        { field: 'id', headerName: 'ID', width: 90 },
        { field: 'name', headerName: 'Name', width: 200 },
        { field: 'email', headerName: 'Email', width: 200 },
        { field: 'phone', headerName: 'Phone', width: 150 }
    ]

    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (!file) return

        setUploading(true)
        setErrors([])

        const fileExt = file.name.split('.').pop()?.toLowerCase()

        if (fileExt === 'csv') {
            Papa.parse(file, {
                header: true,
                skipEmptyLines: true,
                complete: (results) => {
                    const parsed = results.data as any[]
                    const validated = validateLeads(parsed)
                    setLeads(validated)
                    setUploading(false)
                },
                error: (err) => {
                    setErrors([err.message])
                    setUploading(false)
                }
            })
        } else if (fileExt === 'xlsx') {
            const reader = new FileReader()
            reader.onload = (evt) => {
                const bstr = evt.target?.result as string
                const wb = XLSX.read(bstr, { type: 'binary' })
                const wsname = wb.SheetNames[0]
                const ws = wb.Sheets[wsname]
                const data = XLSX.utils.sheet_to_json(ws)
                const validated = validateLeads(data)
                setLeads(validated)
                setUploading(false)
            }
            reader.readAsBinaryString(file)
        } else {
            setErrors(['Unsupported file type. Please upload CSV or XLSX.'])
            setUploading(false)
        }
    }

    const validateLeads = (rows: any[]): Lead[] => {
        const validated: Lead[] = []
        const validationErrors: string[] = []

        rows.forEach((row, index) => {
            const name = row.name || row.Name
            const email = row.email || row.Email
            const phone = row.phone || row.Phone

            if (!name || !email || !phone) {
                validationErrors.push(`Row ${index + 1} is missing required fields.`)
                return
            }

            validated.push({
                id: index + 1,
                name,
                email,
                phone
            })
        })

        setErrors(validationErrors)
        return validated
    }

    const downloadTemplate = () => {
        const ws = XLSX.utils.json_to_sheet([
            { name: 'John Doe', email: 'john@example.com', phone: '1234567890' }
        ])
        const wb = XLSX.utils.book_new()
        XLSX.utils.book_append_sheet(wb, ws, 'Template')
        XLSX.writeFile(wb, 'lead_template.xlsx')
    }

    return (
        <div className="p-4 space-y-4">
            <h2 className="text-xl font-bold">📤 Upload Leads</h2>

            <input
                type="file"
                accept=".csv, .xlsx"
                onChange={handleFileUpload}
                className="mb-2"
            />

            <Button variant="outlined" onClick={downloadTemplate}>
                Download CSV Template
            </Button>

            {uploading && <p>Uploading and parsing file...</p>}

            {errors.length > 0 && (
                <div className="text-red-500">
                    <h4 className="font-semibold">Validation Errors:</h4>
                    <ul>
                        {errors.map((e, i) => (
                            <li key={i}>• {e}</li>
                        ))}
                    </ul>
                </div>
            )}

            {leads.length > 0 && (
                <div style={{ height: 400 }}>
                    <DataGrid
                        rows={leads}
                        columns={columns}
                        paginationModel={{ pageSize: 5, page: 0 }}
                        pageSizeOptions={[5, 10, 20]}
                        pagination
                    />
                </div>
            )}
        </div>
    )
}

export default UploadPage
