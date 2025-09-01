'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { 
  Calendar, 
  Users, 
  Settings, 
  Plus, 
  MoreVertical,
  Clock,
  MapPin,
  ChevronRight,
  UserPlus,
  Bell,
  Lock,
  Globe,
  Share2
} from 'lucide-react'

export default function GroupViewPage({ params }) {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState('events')
  const [showInviteModal, setShowInviteModal] = useState(false)
  
  // Sample group data - will be replaced with real data
  const group = {
    id: params?.id || 'test',
    name: 'Birthday Party',
    description: 'el alma',
    createdAt: '2025-07-15',
    privacy: 'private',
    memberCount: 8,
    color: 'bg-blue-500'
  }

  const members = [
    { id: 1, name: 'John Doe', role: 'admin', avatar: '👨‍💼', joinedAt: '2025-07-15' },
    { id: 2, name: 'Sarah Johnson', role: 'admin', avatar: '👩', joinedAt: '2025-07-15' },
    { id: 3, name: 'Mike Chen', role: 'member', avatar: '👨', joinedAt: '2025-07-20' },
    { id: 4, name: 'Emily Davis', role: 'member', avatar: '👩‍🦰', joinedAt: '2025-07-22' },
    { id: 5, name: 'Alex Rivera', role: 'member', avatar: '🧑', joinedAt: '2025-08-01' },
  ]

  const upcomingEvents = [
    {
      id: 1,
      title: 'Game Night',
      date: '2025-09-02',
      startTime: '10:00',
      endTime: '10:30',
      location: 'Twins',
      attendees: 8,
      isRecurring: true
    },
    {
      id: 2,
      title: 'Lilah goes to FRANCE',
      date: '2025-09-05',
      startTime: '14:00',
      endTime: '15:30',
      location: 'Zoom',
      attendees: 1,
      isRecurring: false
    }
  ]

  const pastEvents = [
    {
      id: 4,
      title: 'Game Night',
      date: '2025-08-25',
      startTime: '18:00',
      endTime: '21:00',
      location: 'Downtown Restaurant',
      attendees: 7
    }
  ]

  const inputStyle = {
    color: 'black'
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-start justify-between">
            <div className="flex items-start space-x-4">
              <div className={`w-16 h-16 ${group.color} rounded-xl flex items-center justify-center text-white text-2xl font-bold`}>
                {group.name.substring(0, 2).toUpperCase()}
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">{group.name}</h1>
                <p className="text-gray-600 mt-1">{group.description}</p>
                <div className="flex items-center space-x-4 mt-3 text-sm text-gray-500">
                  <span className="flex items-center">
                    <Users className="w-4 h-4 mr-1" />
                    {group.memberCount} members
                  </span>
                  <span className="flex items-center">
                    <Calendar className="w-4 h-4 mr-1" />
                    Created {group.createdAt}
                  </span>
                  <span className="flex items-center">
                    {group.privacy === 'private' ? (
                      <>
                        <Lock className="w-4 h-4 mr-1" />
                        Private
                      </>
                    ) : (
                      <>
                        <Globe className="w-4 h-4 mr-1" />
                        Public
                      </>
                    )}
                  </span>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <button
                onClick={() => router.push('/events/create')}
                style={{ backgroundColor: '#7c3aed', color: 'white' }}
                className="px-4 py-2 rounded-lg hover:opacity-90 transition-opacity flex items-center"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Event
              </button>
              <button
                onClick={() => setShowInviteModal(true)}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center"
              >
                <UserPlus className="w-4 h-4 mr-2" />
                Invite Members
              </button>
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <Settings className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8">
            <button
              onClick={() => setActiveTab('events')}
              className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'events'
                  ? 'border-purple-600 text-purple-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              Events
            </button>
            <button
              onClick={() => setActiveTab('members')}
              className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'members'
                  ? 'border-purple-600 text-purple-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              Members ({group.memberCount})
            </button>
            <button
              onClick={() => setActiveTab('settings')}
              className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'settings'
                  ? 'border-purple-600 text-purple-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              Settings
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Events Tab */}
        {activeTab === 'events' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Upcoming Events */}
            <div className="lg:col-span-2 space-y-6">
              <div>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Upcoming Events</h2>
                <div className="space-y-4">
                  {upcomingEvents.map(event => (
                    <div key={event.id} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-start justify-between">
                            <div>
                              <h3 className="font-semibold text-gray-900 text-lg">{event.title}</h3>
                              {event.isRecurring && (
                                <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-blue-100 text-blue-800 mt-1">
                                  Recurring
                                </span>
                              )}
                            </div>
                            <button className="p-1 hover:bg-gray-100 rounded">
                              <MoreVertical className="w-4 h-4 text-gray-500" />
                            </button>
                          </div>
                          
                          <div className="mt-3 space-y-2 text-sm text-gray-600">
                            <div className="flex items-center">
                              <Calendar className="w-4 h-4 mr-2" />
                              {event.date}
                            </div>
                            <div className="flex items-center">
                              <Clock className="w-4 h-4 mr-2" />
                              {event.startTime} - {event.endTime}
                            </div>
                            <div className="flex items-center">
                              <MapPin className="w-4 h-4 mr-2" />
                              {event.location}
                            </div>
                            <div className="flex items-center">
                              <Users className="w-4 h-4 mr-2" />
                              {event.attendees} attending
                            </div>
                          </div>
                          
                          <div className="mt-4 flex space-x-2">
                            <button className="px-3 py-1 bg-purple-100 text-purple-700 rounded-lg hover:bg-purple-200 transition-colors text-sm">
                              View Details
                            </button>
                            <button className="px-3 py-1 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm">
                              Edit
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Past Events */}
              <div>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Past Events</h2>
                <div className="space-y-4">
                  {pastEvents.map(event => (
                    <div key={event.id} className="bg-white rounded-xl shadow-lg p-6 opacity-75">
                      <h3 className="font-semibold text-gray-900">{event.title}</h3>
                      <div className="mt-2 flex items-center space-x-4 text-sm text-gray-600">
                        <span>{event.date}</span>
                        <span>{event.startTime} - {event.endTime}</span>
                        <span>{event.attendees} attended</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Quick Stats */}
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="font-semibold text-gray-900 mb-4">Group Stats</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Total Events</span>
                    <span className="font-semibold text-gray-900">
                      {upcomingEvents.length + pastEvents.length}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">This Month</span>
                    <span className="font-semibold text-gray-900">{upcomingEvents.length}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Active Members</span>
                    <span className="font-semibold text-gray-900">{group.memberCount}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Members Tab */}
        {activeTab === 'members' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                <div className="p-6 border-b">
                  <h2 className="text-xl font-semibold text-gray-900">Group Members</h2>
                </div>
                <div className="divide-y">
                  {members.map(member => (
                    <div key={member.id} className="p-6 hover:bg-gray-50 transition-colors">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center text-2xl">
                            {member.avatar}
                          </div>
                          <div>
                            <h3 className="font-semibold text-gray-900">{member.name}</h3>
                            <p className="text-sm text-gray-600">
                              {member.role === 'admin' ? 'Administrator' : 'Member'} • Joined {member.joinedAt}
                            </p>
                          </div>
                        </div>
                        {member.role === 'admin' && (
                          <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-medium">
                            Admin
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Settings Tab */}
        {activeTab === 'settings' && (
          <div className="max-w-3xl">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Group Settings</h2>
              
              <div className="space-y-6">
                {/* Group Name */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Group Name
                  </label>
                  <input
                    type="text"
                    defaultValue={group.name}
                    style={inputStyle}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>

                {/* Description */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description
                  </label>
                  <textarea
                    rows="3"
                    defaultValue={group.description}
                    style={inputStyle}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-4 pt-4 border-t">
                  <button 
                    style={{ backgroundColor: '#7c3aed', color: 'white' }}
                    className="px-6 py-2 rounded-lg font-medium hover:opacity-90 transition-opacity"
                  >
                    Save Changes
                  </button>
                  <button className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg font-medium hover:bg-gray-300 transition-colors">
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}