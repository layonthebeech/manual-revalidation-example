import { revalidatePath } from 'next/cache'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    // Verify secret token
    const secret = process.env.REVALIDATE_SECRET
    if (secret) {
      const authHeader = request.headers.get('x-revalidate-secret')
      if (authHeader !== secret) {
        return NextResponse.json(
          { error: 'Unauthorized - Invalid secret token' },
          { status: 401 }
        )
      }
    }

    const body = await request.json()
    const { path } = body

    if (!path || typeof path !== 'string') {
      return NextResponse.json(
        { error: 'Path is required and must be a string' },
        { status: 400 }
      )
    }

    // Revalidate the path
    revalidatePath(path)

    return NextResponse.json({
      success: true,
      message: `Path "${path}" has been revalidated successfully`,
      path,
    })
  } catch (error) {
    console.error('Revalidation error:', error)
    return NextResponse.json(
      { 
        error: error instanceof Error ? error.message : 'Failed to revalidate path',
      },
      { status: 500 }
    )
  }
}

