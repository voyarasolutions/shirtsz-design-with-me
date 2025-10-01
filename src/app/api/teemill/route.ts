import { NextRequest, NextResponse } from 'next/server';

const TEEMILL_CONFIG = {
  user: 'voyarasolutions-424295',
  key: 'eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJpc3MiOiJ0ZWVtaWxsLmNvbSIsIm5iZiI6MTc1OTM1MjM1MywiaWF0IjoxNzU5MzUyMzUzLCJleHAiOjEwMDE3NTkzNTIzNTIsInNjb3BlcyI6WyJ2MS5vcmRlcnMiLCJ2MS5jYXRhbG9nIiwidjEuZ2ZuIiwidjEud2FyZWhvdXNlIiwidjEuZnVsZmlsbG1lbnRzIiwidjEuYXV0aC50b2tlbiIsInYxLmRyaXZlIl0sImRhdGEiOiJ7fSIsInN1YiI6InZveWFyYXNvbHV0aW9ucy00MjQyOTUifQ.WD4CIULjYjgsirOGzOWuFhPxJdsfCOa_H4qXOaMKcvTs9YaCPvh4YGrUbDSe7Y2rHouyjNFDpRdwBCUPsxB8mwwumGmwTNuBrOrztgihTCVJFatT6TMrb7iBqGmgX7QS4Yd-ul0r6_Y_aciZ6KyvF6BCjqNgBiLnInUS4OUeDQawJgy_6Qt-5LfB6xRt55GCBP4rmqLyIG5vPsLLnRlrKPhtefeiStfzi6IzbHjwAJ3LHz34kiHlJmYYAc_Il7iO0KCxGJbMnFzDxIERfLmdpQEQRNPZVudsjcLg-hNsKZvRox8a70fooMcZVzgO1KkUP6EJQhKBagfdHG0VRGBHlA',
  baseUrl: 'https://api.teemill.com/v1',
  project: 'voyarasolutions-424295', // Use the user ID as project ID
};

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const endpoint = searchParams.get('endpoint') || 'orders';

    // Map endpoints to correct Teemill API paths based on documentation
    const endpointMap: { [key: string]: string } = {
      'orders': 'orders',
      'products': 'products', 
      'designs': 'designs',
      'account': 'account',
      'user': 'user'
    };

    const apiPath = endpointMap[endpoint] || endpoint;

    // Log the request for debugging
    console.log(`Making Teemill API request to: ${TEEMILL_CONFIG.baseUrl}/${apiPath}`);

    // Use JWT Bearer token authentication
    console.log('Using JWT Bearer token authentication');
    
    // Add project parameter to URL for endpoints that require it
    const url = `${TEEMILL_CONFIG.baseUrl}/${apiPath}?project=${TEEMILL_CONFIG.project}`;
    
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${TEEMILL_CONFIG.key}`,
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'User-Agent': 'ShirtSz-Design-App/1.0',
      },
    });

    console.log(`Teemill API response status: ${response.status}`);

    if (!response.ok) {
      const errorText = await response.text();
      console.error(`Teemill API Error ${response.status}:`, errorText);
      
      // Return more specific error information
      return NextResponse.json(
        { 
          error: `Teemill API Error: ${response.status}`,
          details: errorText,
          endpoint: endpoint,
          apiPath: apiPath,
          url: `${TEEMILL_CONFIG.baseUrl}/${apiPath}`
        },
        { status: response.status }
      );
    }

    const data = await response.json();
    console.log('Teemill API success:', data);
    return NextResponse.json(data);
  } catch (error) {
    console.error('Teemill API Error:', error);
    return NextResponse.json(
      { 
        error: 'Failed to fetch from Teemill API',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const endpoint = searchParams.get('endpoint') || 'orders';
    const body = await request.json();

    // Map endpoints to correct Teemill API paths
    const endpointMap: { [key: string]: string } = {
      'orders': 'orders',
      'products': 'products', 
      'designs': 'designs',
      'account': 'account',
      'user': 'user'
    };

    const apiPath = endpointMap[endpoint] || endpoint;

    console.log(`Making Teemill API POST request to: ${TEEMILL_CONFIG.baseUrl}/${apiPath}`);

    // Use JWT Bearer token authentication with project parameter
    const url = `${TEEMILL_CONFIG.baseUrl}/${apiPath}?project=${TEEMILL_CONFIG.project}`;
    
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${TEEMILL_CONFIG.key}`,
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'User-Agent': 'ShirtSz-Design-App/1.0',
      },
      body: JSON.stringify(body),
    });

    console.log(`Teemill API POST response status: ${response.status}`);

    if (!response.ok) {
      const errorText = await response.text();
      console.error(`Teemill API POST Error ${response.status}:`, errorText);
      
      return NextResponse.json(
        { 
          error: `Teemill API Error: ${response.status}`,
          details: errorText,
          endpoint: endpoint,
          apiPath: apiPath,
          url: `${TEEMILL_CONFIG.baseUrl}/${apiPath}`
        },
        { status: response.status }
      );
    }

    const data = await response.json();
    console.log('Teemill API POST success:', data);
    return NextResponse.json(data);
  } catch (error) {
    console.error('Teemill API Error:', error);
    return NextResponse.json(
      { 
        error: 'Failed to create in Teemill API',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}
