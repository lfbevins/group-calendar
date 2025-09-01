// this is the homepage 
'use client'

import { useState } from 'react'
import { Calendar, Users, Plus, Settings } from 'lucide-react'

export default function HomePage() {
  const [currentDate, setCurrentDate] = useState(new Date())

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Calendar className="h-8 w-8 text-indigo-600" />
              <h1 className="text-2xl font-bold text-gray-900">GroupCalendar</h1>
            </div>
            <nav className="hidden md:flex space-x-8">
              <a href="#" className="text-gray-700 hover:text-indigo-600">Dashboard</a>
              <a href="#" className="text-gray-700 hover:text-indigo-600">My Groups</a>
              <a href="#" className="text-gray-700 hover:text-indigo-600">Friends</a>
              <a href="#" className="text-gray-700 hover:text-indigo-600">Events</a>
            </nav>
            <div className="flex items-center space-x-4">
              <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 flex items-center space-x-2">
                <Plus className="h-4 w-4" />
                <span>New Event</span>
              </button>
              <Settings className="h-6 w-6 text-gray-500 cursor-pointer hover:text-gray-700" />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Welcome to GroupCalendar</h2>
          <p className="text-gray-600 mb-4">Organize events, manage groups, and stay connected with friends.</p>
          
          {/* Quick Actions */}
          <div className="grid md:grid-cols-3 gap-4 mt-6">
            <button className="bg-indigo-50 hover:bg-indigo-100 p-4 rounded-lg text-left transition-colors">
              <Users className="h-8 w-8 text-indigo-600 mb-2" />
              <h3 className="font-semibold text-gray-900">Create Group</h3>
              <p className="text-sm text-gray-600">Start a new group and invite friends</p>
            </button>
            
            <button className="bg-green-50 hover:bg-green-100 p-4 rounded-lg text-left transition-colors">
              <Calendar className="h-8 w-8 text-green-600 mb-2" />
              <h3 className="font-semibold text-gray-900">Schedule Event</h3>
              <p className="text-sm text-gray-600">Plan your next group activity</p>
            </button>
            
            <button className="bg-purple-50 hover:bg-purple-100 p-4 rounded-lg text-left transition-colors">
              <Plus className="h-8 w-8 text-purple-600 mb-2" />
              <h3 className="font-semibold text-gray-900">Add Friends</h3>
              <p className="text-sm text-gray-600">Connect with more people</p>
            </button>
          </div>
        </div>

        {/* Dashboard Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Upcoming Events */}
          <div className="lg:col-span-2 bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Upcoming Events</h3>
            <div className="space-y-4">
              <div className="border-l-4 border-blue-500 pl-4 py-2">
                <h4 className="font-medium text-gray-900">Team Meeting</h4>
                <p className="text-sm text-gray-600">Tomorrow at 2:00 PM</p>
                <p className="text-sm text-gray-500">Work Group</p>
              </div>
              <div className="border-l-4 border-green-500 pl-4 py-2">
                <h4 className="font-medium text-gray-900">Movie Night</h4>
                <p className="text-sm text-gray-600">Friday at 7:30 PM</p>
                <p className="text-sm text-gray-500">Friends Group</p>
              </div>
              <div className="border-l-4 border-purple-500 pl-4 py-2">
                <h4 className="font-medium text-gray-900">Birthday Party</h4>
                <p className="text-sm text-gray-600">Sunday at 3:00 PM</p>
                <p className="text-sm text-gray-500">Family Group</p>
              </div>
            </div>
          </div>

          {/* My Groups */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">My Groups</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 p-2 hover:bg-gray-50 rounded">
                <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                <span className="text-gray-900">Work Team</span>
                <span className="text-sm text-gray-500 ml-auto">8 members</span>
              </div>
              <div className="flex items-center space-x-3 p-2 hover:bg-gray-50 rounded">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-gray-900">Close Friends</span>
                <span className="text-sm text-gray-500 ml-auto">5 members</span>
              </div>
              <div className="flex items-center space-x-3 p-2 hover:bg-gray-50 rounded">
                <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                <span className="text-gray-900">Family</span>
                <span className="text-sm text-gray-500 ml-auto">12 members</span>
              </div>
            </div>
            <button className="w-full mt-4 text-indigo-600 hover:text-indigo-800 text-sm font-medium">
              View all groups →
            </button>
          </div>
        </div>
      </main>
    </div>
  )
}