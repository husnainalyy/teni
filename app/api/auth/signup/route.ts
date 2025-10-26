import { NextResponse } from 'next/server'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-this'

export async function POST(request: Request) {
  try {
    const { firstName, lastName, email, password, practiceName } = await request.json()

    // Validation
    if (!firstName || !lastName || !email || !password || !practiceName) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      )
    }

    if (password.length < 8) {
      return NextResponse.json(
        { error: 'Password must be at least 8 characters' },
        { status: 400 }
      )
    }

    // Check if user exists (in production, query database)
    // For now, we'll just proceed

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10)

    // In production, save to database
    // For now, create a mock user object
    const user = {
      id: Date.now().toString(),
      email,
      firstName,
      lastName,
      practiceName,
    }

    // Generate token
    const token = jwt.sign(
      { userId: user.id, email: user.email },
      JWT_SECRET,
      { expiresIn: '7d' }
    )

    return NextResponse.json({
      token,
      user: {
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        practiceName: user.practiceName,
      },
    }, { status: 201 })
  } catch (error) {
    console.error('Signup error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
