import { NextResponse } from 'next/server';

export async function POST() {
  // Using your Tavus API key and updated persona/replica
  const apiKey = "372434ff5be04dd5aa7d92e901001ea9";
  const personaId = "p0e829b39124"; // Updated persona ID
  const replicaId = "rf4703150052"; // Updated replica ID

  if (!apiKey || !personaId) {
    return NextResponse.json(
      { error: 'Missing Tavus configuration' },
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
