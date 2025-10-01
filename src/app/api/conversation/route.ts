import { NextResponse } from 'next/server';

export async function POST() {
  // Using environment variables for security
  const apiKey = process.env.TAVUS_API_KEY;
  const personaId = process.env.TAVUS_PERSONA_ID;
  const replicaId = process.env.TAVUS_REPLICA_ID;

  if (!apiKey || !personaId) {
    console.error('Missing Tavus configuration:', { 
      hasApiKey: !!apiKey, 
      hasPersonaId: !!personaId,
      hasReplicaId: !!replicaId 
    });
    return NextResponse.json(
      { error: 'Missing Tavus configuration', details: 'Check environment variables' },
      { status: 500 }
    );
  }

  try {
    const payload: any = {
      persona_id: personaId,
      conversation_name: `shirtsz-session-${Date.now()}`,
      conversational_context: 'Customer designing custom t-shirt with Tavi Creative Director',
    };

    if (replicaId) {
      payload.replica_id = replicaId;
    }

    const response = await fetch('https://tavusapi.com/v2/conversations', {
      method: 'POST',
      headers: {
        'x-api-key': apiKey,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Tavus API Error:', errorText);
      return NextResponse.json(
        { error: 'Failed to create conversation', details: errorText },
        { status: response.status }
      );
    }

    const data = await response.json();

    return NextResponse.json({
      conversationUrl: data.conversation_url,
      id: data.conversation_id,
    });
  } catch (error) {
    console.error('Server error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// Handle OPTIONS for CORS
export async function OPTIONS() {
  return new NextResponse(null, {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  });
}
