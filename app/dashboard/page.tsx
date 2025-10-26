'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { format } from 'date-fns'

interface Patient {
  id: string
  name: string
  dateOfBirth: string
  email: string
  phone: string
  lastVisit: string
  notes: number
}

interface Consultation {
  id: string
  patientName: string
  date: string
  type: string
  status: string
}

export default function DashboardPage() {
  const router = useRouter()
  const [patients, setPatients] = useState<Patient[]>([])
  const [consultations, setConsultations] = useState<Consultation[]>([])
  const [loading, setLoading] = useState(true)
  const [recording, setRecording] = useState(false)
  const [isUploading, setIsUploading] = useState(false)

  useEffect(() => {
    // Check authentication
    const token = localStorage.getItem('token')
    if (!token) {
      router.push('/login')
      return
    }

    // Load dashboard data
    loadDashboardData()
  }, [router])

  const loadDashboardData = async () => {
    try {
      // In a real app, this would fetch from your API
      setPatients([
        {
          id: '1',
          name: 'John Smith',
          dateOfBirth: '1985-03-15',
          email: 'john.smith@email.com',
          phone: '555-0123',
          lastVisit: '2025-03-10',
          notes: 5,
        },
        {
          id: '2',
          name: 'Emily Johnson',
          dateOfBirth: '1990-07-22',
          email: 'emily.j@email.com',
          phone: '555-0124',
          lastVisit: '2025-03-08',
          notes: 3,
        },
      ])

      setConsultations([
        { id: '1', patientName: 'John Smith', date: '2025-03-15', type: 'Regular Checkup', status: 'completed' },
        { id: '2', patientName: 'Emily Johnson', date: '2025-03-16', type: 'Root Canal', status: 'pending' },
      ])
    } catch (error) {
      console.error('Error loading dashboard:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('token')
    router.push('/')
  }

  const startRecording = () => {
    setRecording(true)
    // Simulate recording
    setTimeout(() => {
      setRecording(false)
      setIsUploading(true)
      setTimeout(() => {
        setIsUploading(false)
        loadDashboardData()
      }, 2000)
    }, 3000)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-8">
              <Link href="/dashboard">
                <span className="text-2xl font-bold text-primary-600">🦷 DrReport</span>
              </Link>
              <div className="hidden md:flex space-x-4">
                <a href="#patients" className="text-gray-700 hover:text-primary-600">Patients</a>
                <a href="#consultations" className="text-gray-700 hover:text-primary-600">Consultations</a>
                <a href="#settings" className="text-gray-700 hover:text-primary-600">Settings</a>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="text-gray-700 hover:text-primary-600 font-medium"
            >
              Logout
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-1">Welcome back to your practice management</p>
        </div>

        {/* Recording Section */}
        <div className="card mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">New Recording</h2>
          <div className="flex items-center space-x-4">
            <button
              onClick={startRecording}
              disabled={recording || isUploading}
              className={`${
                recording
                  ? 'bg-red-600 hover:bg-red-700'
                  : isUploading
                  ? 'bg-yellow-600 hover:bg-yellow-700'
                  : 'bg-primary-600 hover:bg-primary-700'
              } text-white font-semibold py-3 px-6 rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed`}
            >
              {recording ? '⏹ Stop Recording' : isUploading ? '⏳ Processing...' : '🎤 Start Recording'}
            </button>
            <span className="text-gray-600">
              {recording
                ? 'Recording in progress...'
                : isUploading
                ? 'AI is analyzing your recording...'
                : 'Click to start recording a consultation'}
            </span>
          </div>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="card">
            <div className="text-sm text-gray-600 mb-1">Total Patients</div>
            <div className="text-3xl font-bold text-gray-900">{patients.length}</div>
          </div>
          <div className="card">
            <div className="text-sm text-gray-600 mb-1">Consultations This Month</div>
            <div className="text-3xl font-bold text-gray-900">
              {consultations.filter((c) => c.status === 'completed').length}
            </div>
          </div>
          <div className="card">
            <div className="text-sm text-gray-600 mb-1">Time Saved</div>
            <div className="text-3xl font-bold text-gray-900">24hr</div>
          </div>
          <div className="card">
            <div className="text-sm text-gray-600 mb-1">Subscription</div>
            <div className="text-xl font-bold text-primary-600">Professional</div>
          </div>
        </div>

        {/* Recent Consultations */}
        <div className="card mb-8">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold text-gray-900">Recent Consultations</h2>
            <Link href="/dashboard/consultations" className="text-primary-600 hover:text-primary-700">
              View all →
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Patient
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Type
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {consultations.map((consultation) => (
                  <tr key={consultation.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {consultation.patientName}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {format(new Date(consultation.date), 'MMM d, yyyy')}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {consultation.type}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                          consultation.status === 'completed'
                            ? 'bg-green-100 text-green-800'
                            : 'bg-yellow-100 text-yellow-800'
                        }`}
                      >
                        {consultation.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Patients */}
        <div className="card">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold text-gray-900">Patients</h2>
            <Link href="/dashboard/patients" className="text-primary-600 hover:text-primary-700">
              View all →
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Name
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    DOB
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Contact
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Last Visit
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Records
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {patients.map((patient) => (
                  <tr key={patient.id} className="hover:bg-gray-50 cursor-pointer">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {patient.name}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {format(new Date(patient.dateOfBirth), 'MMM d, yyyy')}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {patient.email}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {format(new Date(patient.lastVisit), 'MMM d, yyyy')}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-primary-600">
                      {patient.notes} notes
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  )
}
