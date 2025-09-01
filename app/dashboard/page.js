'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function Dashboard() {
  const [userName] = useState('Jane')
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                GroupCalendar
              </h1>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/profile">
                <button className="text-gray-600 hover:text-gray-900">Profile</button>
              </Link>
              <Link href="/signin">
                <button className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors">
                  Sign Out
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-800">Welcome back, {userName}!</h2>
          <p className="text-gray-600 mt-2">Here's what's happening with your groups today.</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">Total Groups</p>
                <p className="text-2xl font-bold text-gray-800">8</p>
              </div>
              <div className="bg-blue-100 p-3 rounded-lg">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">Upcoming Events</p>
                <p className="text-2xl font-bold text-gray-800">12</p>
              </div>
              <div className="bg-purple-100 p-3 rounded-lg">
                <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">Friends</p>
                <p className="text-2xl font-bold text-gray-800">24</p>
              </div>
              <div className="bg-green-100 p-3 rounded-lg">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">This Week</p>
                <p className="text-2xl font-bold text-gray-800">5</p>
              </div>
              <div className="bg-yellow-100 p-3 rounded-lg">
                <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Quick Actions</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Link href="/groups/create">
              <div className="bg-white hover:bg-gray-50 p-6 rounded-lg shadow-sm text-left transition-colors border border-gray-200 cursor-pointer">
                <div className="flex items-center mb-3">
                  <div className="bg-blue-500 p-2 rounded-lg">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                  </div>
                </div>
                <h4 className="font-semibold text-gray-800">Create Group</h4>
                <p className="text-sm text-gray-600 mt-1">Start a new group for your events</p>
              </div>
            </Link>

            <Link href="/events/create">
              <div className="bg-white hover:bg-gray-50 p-6 rounded-lg shadow-sm text-left transition-colors border border-gray-200 cursor-pointer">
                <div className="flex items-center mb-3">
                  <div className="bg-purple-500 p-2 rounded-lg">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                </div>
                <h4 className="font-semibold text-gray-800">Create Event</h4>
                <p className="text-sm text-gray-600 mt-1">Schedule a new event</p>
              </div>
            </Link>

            <Link href="/friends">
              <div className="bg-white hover:bg-gray-50 p-6 rounded-lg shadow-sm text-left transition-colors border border-gray-200 cursor-pointer">
                <div className="flex items-center mb-3">
                  <div className="bg-green-500 p-2 rounded-lg">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                    </svg>
                  </div>
                </div>
                <h4 className="font-semibold text-gray-800">Add Friends</h4>
                <p className="text-sm text-gray-600 mt-1">Connect with friends</p>
              </div>
            </Link>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Upcoming Events */}
          <div className="lg:col-span-2 bg-white rounded-xl shadow-sm p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-gray-800">Upcoming Events</h3>
              <Link href="/calendar">
                <button className="text-sm text-purple-600 hover:text-purple-700">View all</button>
              </Link>
            </div>
            <div className="space-y-3">
              <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                <div className="bg-blue-100 p-2 rounded-lg mr-3">
                  <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <div className="flex-1">
                  <p className="font-medium text-gray-800">Team Meeting</p>
                  <p className="text-sm text-gray-600">Today at 2:00 PM</p>
                </div>
                <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">Work</span>
              </div>

              <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                <div className="bg-purple-100 p-2 rounded-lg mr-3">
                  <svg className="w-4 h-4 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <div className="flex-1">
                  <p className="font-medium text-gray-800">Birthday Party</p>
                  <p className="text-sm text-gray-600">Tomorrow at 6:00 PM</p>
                </div>
                <span className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded">Friends</span>
              </div>

              <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                <div className="bg-green-100 p-2 rounded-lg mr-3">
                  <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <div className="flex-1">
                  <p className="font-medium text-gray-800">Book Club</p>
                  <p className="text-sm text-gray-600">Friday at 7:00 PM</p>
                </div>
                <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">Hobbies</span>
              </div>
            </div>
          </div>

          {/* Your Groups */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-gray-800">Your Groups</h3>
              <Link href="/groups/create">
                <button className="text-sm text-purple-600 hover:text-purple-700">View all</button>
              </Link>
            </div>
            <div className="space-y-3">
              <Link href="/groups/test">
                <div className="flex items-center justify-between p-2 hover:bg-gray-50 rounded-lg cursor-pointer">
                  <div className="flex items-center">
                    <div className="bg-blue-500 w-8 h-8 rounded-lg flex items-center justify-center text-white text-sm mr-3">
                      W
                    </div>
                    <div>
                      <p className="font-medium text-gray-800">Work Team</p>
                      <p className="text-xs text-gray-600">8 members</p>
                    </div>
                  </div>
                  <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">2 events</span>
                </div>
              </Link>

              <Link href="/groups/test">
                <div className="flex items-center justify-between p-2 hover:bg-gray-50 rounded-lg cursor-pointer">
                  <div className="flex items-center">
                    <div className="bg-purple-500 w-8 h-8 rounded-lg flex items-center justify-center text-white text-sm mr-3">
                      F
                    </div>
                    <div>
                      <p className="font-medium text-gray-800">Friends</p>
                      <p className="text-xs text-gray-600">12 members</p>
                    </div>
                  </div>
                  <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">5 events</span>
                </div>
              </Link>

              <Link href="/groups/test">
                <div className="flex items-center justify-between p-2 hover:bg-gray-50 rounded-lg cursor-pointer">
                  <div className="flex items-center">
                    <div className="bg-green-500 w-8 h-8 rounded-lg flex items-center justify-center text-white text-sm mr-3">
                      B
                    </div>
                    <div>
                      <p className="font-medium text-gray-800">Book Club</p>
                      <p className="text-xs text-gray-600">6 members</p>
                    </div>
                  </div>
                  <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">1 event</span>
                </div>
              </Link>
            </div>
          </div>
        </div>

        {/* Calendar Preview */}
        <div className="mt-6 bg-white rounded-xl shadow-sm p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-gray-800">Calendar</h3>
            <Link href="/calendar">
              <button className="text-sm text-purple-600 hover:text-purple-700">View full calendar</button>
            </Link>
          </div>
          <div className="bg-gray-50 p-4 rounded-lg text-center">
            <p className="text-sm text-gray-600">Calendar preview will go here</p>
            <Link href="/calendar">
              <button className="mt-3 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors text-sm">
                View Calendar
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}