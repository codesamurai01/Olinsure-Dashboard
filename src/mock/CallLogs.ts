export type CallLog = {
    id: number
    leadName: string
    phone: string
    callTime: string
    duration: string
    status: 'completed' | 'missed' | 'failed'
    transcript?: string
    audioUrl?: string
}

export const mockCalls: CallLog[] = [
    {
        id: 1,
        leadName: 'John Doe',
        phone: '9876543210',
        callTime: '2025-08-01T10:30:00Z',
        duration: '00:04:35',
        status: 'completed',
        transcript: 'Hello John, we discussed your policy renewal...',
        audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3'
    },
    {
        id: 2,
        leadName: 'Alice Smith',
        phone: '9123456780',
        callTime: '2025-08-02T14:15:00Z',
        duration: '00:00:00',
        status: 'missed',
        transcript: '',
        audioUrl: ''
    }
]
