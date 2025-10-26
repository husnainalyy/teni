import { NextResponse } from 'next/server'

// This is a placeholder for AI transcription
// In production, integrate with OpenAI Whisper API or similar service
export async function POST(request: Request) {
  try {
    const { audioFile } = await request.json()

    if (!audioFile) {
      return NextResponse.json(
        { error: 'Audio file is required' },
        { status: 400 }
      )
    }

    // TODO: Integrate with OpenAI Whisper API or similar service
    // For now, return a mock response
    
    const mockTranscript = `
      Patient presents with complaint of tooth pain in the upper right molar. 
      Pain started 3 days ago and has been intermittent. No swelling reported.
      Patient reports sensitivity to hot and cold beverages.
      
      Clinical examination reveals:
      - Cavity visible in tooth #2
      - Percussion test: positive
      - Cold test: positive
      
      Diagnosis: Irreversible pulpitis
      Treatment plan: Root canal therapy
      Prescription: Amoxicillin 500mg TID for 5 days, Ibuprofen 400mg as needed
      
      Follow-up: Return in 1 week for root canal treatment.
    `

    return NextResponse.json({
      transcript: mockTranscript,
      confidence: 0.92,
      duration: 180, // seconds
    })
  } catch (error) {
    console.error('Transcription error:', error)
    return NextResponse.json(
      { error: 'Failed to transcribe audio' },
      { status: 500 }
    )
  }
}
