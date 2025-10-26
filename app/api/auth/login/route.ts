import { NextResponse } from 'next/server'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'

// In production, use environment variables and a proper database
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-this'

// Mock users - in production, query from database
const mockUsers = [
  {
    id: '1',
    email: 'demo@drreport.com',
    password: '$2a$10$rX9QNz6JGH3DHKNyKBXuH.SLJ8qQGZJXrNRjH9Y0V.Z6V5Z9GvK9i', // 'password'
    firstName: 'Demo',
    lastName: 'User',
    practiceName: 'Demo Dental Clinic',
  },
]

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json()

    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email and password are required' },
        { status: 400 }
      )
    }

    // Find user
    const user = mockUsers.find((u) => u.email === email)
    
    if (!user) {
      return NextResponse.json(
        { error: 'Invalid credentials' },
        { status: 401 }
      )
    }

    // Check password
    const isValid = await bcrypt.compare(password, user.password)
    
    if (!isValid) {
      return NextResponse.json(
        { error: 'Invalid credentials' },
        { status: 401 }
      )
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
    })
  } catch (error) {
    console.error('Login error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
