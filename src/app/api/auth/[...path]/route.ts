import { NextRequest, NextResponse } from 'next/server';

/**
 * API Route Handler - Proxies all /api/auth/* requests to the backend server
 * This is a catch-all route that handles all authentication endpoints
 */
export async function POST(
  request: NextRequest,
  { params }: { params: { path: string[] } }
) {
  try {
    const path = params.path.join('/');
    
    // Get backend URL from environment or use default
    // Remove /api suffix if present since we're already in /api/auth route
    let backendUrl = process.env.NEXT_PUBLIC_API_BASE || 
                     process.env.NEXT_PUBLIC_API_URL || 
                     process.env.BACKEND_URL || 
                     'http://localhost:5000';
    
    // Remove trailing /api if present
    if (backendUrl.endsWith('/api')) {
      backendUrl = backendUrl.slice(0, -4);
    }
    // Remove trailing slash
    backendUrl = backendUrl.replace(/\/$/, '');
    
    // Construct full backend URL (backend should be at root, so add /api/auth)
    const fullUrl = `${backendUrl}/api/auth/${path}`;
    
    // Get request body
    const body = await request.json();
    
    console.log(`[API Proxy] POST /api/auth/${path} -> ${fullUrl}`);
    
    // Forward request to backend
    const response = await fetch(fullUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(request.headers.get('authorization') && {
          'Authorization': request.headers.get('authorization')!
        }),
      },
      body: JSON.stringify(body),
    });
    
    // Get response text first to check content type
    const responseText = await response.text();
    
    // Try to parse as JSON
    let data;
    try {
      data = JSON.parse(responseText);
    } catch (parseError) {
      // If not JSON, return error
      console.error('[API Proxy] Non-JSON response:', responseText.substring(0, 200));
      return NextResponse.json(
        { 
          success: false, 
          error: 'Invalid response from server. The backend API may not be available.',
          details: responseText.substring(0, 200)
        },
        { status: 502 }
      );
    }
    
    // Return response with same status
    return NextResponse.json(data, { status: response.status });
  } catch (error) {
    console.error('[API Proxy] Error:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: error instanceof Error ? error.message : 'Internal server error' 
      },
      { status: 500 }
    );
  }
}

export async function GET(
  request: NextRequest,
  { params }: { params: { path: string[] } }
) {
  try {
    const path = params.path.join('/');
    
    // Get backend URL from environment or use default
    // Remove /api suffix if present since we're already in /api/auth route
    let backendUrl = process.env.NEXT_PUBLIC_API_BASE || 
                     process.env.NEXT_PUBLIC_API_URL || 
                     process.env.BACKEND_URL || 
                     'http://localhost:5000';
    
    // Remove trailing /api if present
    if (backendUrl.endsWith('/api')) {
      backendUrl = backendUrl.slice(0, -4);
    }
    // Remove trailing slash
    backendUrl = backendUrl.replace(/\/$/, '');
    
    // Construct full backend URL (backend should be at root, so add /api/auth)
    const fullUrl = `${backendUrl}/api/auth/${path}`;
    
    console.log(`[API Proxy] GET /api/auth/${path} -> ${fullUrl}`);
    
    // Forward request to backend
    const response = await fetch(fullUrl, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        ...(request.headers.get('authorization') && {
          'Authorization': request.headers.get('authorization')!
        }),
      },
    });
    
    // Get response text first to check content type
    const responseText = await response.text();
    
    // Try to parse as JSON
    let data;
    try {
      data = JSON.parse(responseText);
    } catch (parseError) {
      // If not JSON, return error
      console.error('[API Proxy] Non-JSON response:', responseText.substring(0, 200));
      return NextResponse.json(
        { 
          success: false, 
          error: 'Invalid response from server. The backend API may not be available.',
          details: responseText.substring(0, 200)
        },
        { status: 502 }
      );
    }
    
    // Return response with same status
    return NextResponse.json(data, { status: response.status });
  } catch (error) {
    console.error('[API Proxy] Error:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: error instanceof Error ? error.message : 'Internal server error' 
      },
      { status: 500 }
    );
  }
}

