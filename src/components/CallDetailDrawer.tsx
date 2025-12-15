import {
    CircularProgress,
    Divider,
    Drawer,
    Typography
} from '@mui/material'
import { useEffect, useState } from 'react'
import AudioPlayer from 'react-h5-audio-player'
import 'react-h5-audio-player/lib/styles.css'

type TranscriptResponse = {
    transcript: string
}

type AudioUrlResponse = {
    audioUrl: string
}

type Props = {
    callId: number | null
    open: boolean
    onClose: () => void
}

const CallDetailDrawer = ({ callId, open, onClose }: Props) => {
    const [transcript, setTranscript] = useState<string>('')
    const [audioUrl, setAudioUrl] = useState<string>('')
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        if (!callId || !open) return

        setLoading(true)
        Promise.all([
            fetch(`/api/transcripts/${callId}`).then((res) => res.json()),
            fetch(`/api/audio-url/${callId}`).then((res) => res.json())
        ])
            .then(([transcriptRes, audioRes]: [TranscriptResponse, AudioUrlResponse]) => {
                setTranscript(transcriptRes.transcript)
                setAudioUrl(audioRes.audioUrl)
            })
            .catch(() => {
                setTranscript('Failed to fetch transcript.')
                setAudioUrl('')
            })
            .finally(() => setLoading(false))
    }, [callId, open])

    return (
        <Drawer anchor="right" open={open} onClose={onClose}>
            <div className="w-[400px] p-4 space-y-4">
                <Typography variant="h6">Call Details</Typography>
                <Divider />

                {loading ? (
                    <div className="flex justify-center py-8">
                        <CircularProgress />
                    </div>
                ) : (
                    <>
                        <div>
                            <Typography variant="subtitle1">Transcript:</Typography>
                            <div className="bg-gray-100 p-2 rounded text-sm h-[150px] overflow-y-auto whitespace-pre-wrap">
                                {transcript || 'Transcript not available.'}
                            </div>
                        </div>

                        <div>
                            <Typography variant="subtitle1">Recording:</Typography>
                            {audioUrl ? (
                                <AudioPlayer src={audioUrl} />
                            ) : (
                                <Typography variant="body2" color="textSecondary">
                                    No audio available.
                                </Typography>
                            )}
                        </div>
                    </>
                )}
            </div>
        </Drawer>
    )
}

export default CallDetailDrawer
