'use client'
import Link from 'next/link'
import { useState } from 'react'
import { Search, UserPlus, Check, X, Users, Calendar, Share2, Bell, User } from 'lucide-react'

export default function FriendsPage() {
  const [activeTab, setActiveTab] = useState('friends') // friends, requests, find
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedFriend, setSelectedFriend] = useState(null)
  
  // Sample data - will be replaced with real data
  const [friends] = useState([
    { id: 1, name: 'Sarah Johnson', username: '@sarahj', status: 'online', sharedCalendars: 2, avatar: '👩' },
    { id: 2, name: 'Mike Chen', username: '@mikechen', status: 'offline', sharedCalendars: 1, avatar: '👨' },
    { id: 3, name: 'Emily Davis', username: '@emilyd', status: 'online', sharedCalendars: 3, avatar: '👩‍🦰' },
    { id: 4, name: 'Alex Rivera', username: '@alexr', status: 'busy', sharedCalendars: 1, avatar: '🧑' },
  ])
  
  const [friendRequests] = useState([
    { id: 5, name: 'Jordan Smith', username: '@jordans', mutualFriends: 3, avatar: '👤' },
    { id: 6, name: 'Taylor Wilson', username: '@taylorw', mutualFriends: 5, avatar: '👤' },
  ])
  
  const [searchResults] = useState([
    { id: 7, name: 'Chris Martinez', username: '@chrism', mutualFriends: 2, avatar: '👤' },
    { id: 8, name: 'Morgan Lee', username: '@morganl', mutualFriends: 1, avatar: '👤' },
    { id: 9, name: 'Jamie Brown', username: '@jamieb', mutualFriends: 0, avatar: '👤' },
  ])

  const getStatusColor = (status) => {
    switch(status) {
      case 'online': return 'bg-green-500'
      case 'busy': return 'bg-yellow-500'
      case 'offline': return 'bg-gray-400'
      default: return 'bg-gray-400'
    }
  }

  const inputStyle = {
    color: 'black'
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
<div className="bg-white rounded-xl shadow-lg p-6 mb-6">
  <div className="flex items-center justify-between mb-6">
    <h1 className="text-3xl font-bold text-gray-900">Friends</h1>
    <Link href="/dashboard">
      <button className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors">
        Back to Dashboard
      </button>
    </Link>
  </div>
          
          {/* Tab Navigation */}
          <div className="flex space-x-1 bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setActiveTab('friends')}
              className={`flex-1 py-2 px-4 rounded-lg font-medium transition-colors ${
                activeTab === 'friends' 
                  ? 'bg-white text-purple-600 shadow-sm' 
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Users className="w-4 h-4 inline mr-2" />
              My Friends ({friends.length})
            </button>
            <button
              onClick={() => setActiveTab('requests')}
              className={`flex-1 py-2 px-4 rounded-lg font-medium transition-colors relative ${
                activeTab === 'requests' 
                  ? 'bg-white text-purple-600 shadow-sm' 
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Bell className="w-4 h-4 inline mr-2" />
              Requests ({friendRequests.length})
              {friendRequests.length > 0 && (
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              )}
            </button>
            <button
              onClick={() => setActiveTab('find')}
              className={`flex-1 py-2 px-4 rounded-lg font-medium transition-colors ${
                activeTab === 'find' 
                  ? 'bg-white text-purple-600 shadow-sm' 
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Search className="w-4 h-4 inline mr-2" />
              Find Friends
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Search Bar (for Find Friends tab) */}
            {activeTab === 'find' && (
              <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Search by name or username..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    style={inputStyle}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent placeholder-gray-600"
                  />
                </div>
              </div>
            )}

            {/* Friends List */}
            {activeTab === 'friends' && (
              <div className="space-y-4">
                {friends.map(friend => (
                  <div key={friend.id} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="relative">
                          <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center text-2xl">
                            {friend.avatar}
                          </div>
                          <div className={`absolute bottom-0 right-0 w-3 h-3 ${getStatusColor(friend.status)} rounded-full border-2 border-white`}></div>
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900">{friend.name}</h3>
                          <p className="text-sm text-gray-600">{friend.username}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <button 
                          onClick={() => setSelectedFriend(friend)}
                          className="p-2 bg-purple-100 text-purple-600 rounded-lg hover:bg-purple-200 transition-colors"
                        >
                          <Calendar className="w-4 h-4" />
                        </button>
                        <button className="p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition-colors">
                          <Share2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    <div className="mt-3 text-sm text-gray-600">
                      Sharing {friend.sharedCalendars} calendar{friend.sharedCalendars !== 1 ? 's' : ''} with you
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Friend Requests */}
            {activeTab === 'requests' && (
              <div className="space-y-4">
                {friendRequests.length > 0 ? (
                  friendRequests.map(request => (
                    <div key={request.id} className="bg-white rounded-xl shadow-lg p-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center text-2xl">
                            {request.avatar}
                          </div>
                          <div>
                            <h3 className="font-semibold text-gray-900">{request.name}</h3>
                            <p className="text-sm text-gray-600">{request.username}</p>
                            <p className="text-xs text-gray-500 mt-1">
                              {request.mutualFriends} mutual friend{request.mutualFriends !== 1 ? 's' : ''}
                            </p>
                          </div>
                        </div>
                        <div className="flex space-x-2">
                          <button className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors flex items-center">
                            <Check className="w-4 h-4 mr-1" />
                            Accept
                          </button>
                          <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors flex items-center">
                            <X className="w-4 h-4 mr-1" />
                            Decline
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="bg-white rounded-xl shadow-lg p-12 text-center">
                    <Bell className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600">No pending friend requests</p>
                  </div>
                )}
              </div>
            )}

            {/* Search Results */}
            {activeTab === 'find' && (
              <div className="space-y-4">
                {searchResults.map(person => (
                  <div key={person.id} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center text-2xl">
                          {person.avatar}
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900">{person.name}</h3>
                          <p className="text-sm text-gray-600">{person.username}</p>
                          {person.mutualFriends > 0 && (
                            <p className="text-xs text-gray-500 mt-1">
                              {person.mutualFriends} mutual friend{person.mutualFriends !== 1 ? 's' : ''}
                            </p>
                          )}
                        </div>
                      </div>
                      <button className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors flex items-center">
                        <UserPlus className="w-4 h-4 mr-2" />
                        Add Friend
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Friend Stats */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Friend Stats</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Total Friends</span>
                  <span className="font-semibold text-gray-900">{friends.length}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Shared Calendars</span>
                  <span className="font-semibold text-gray-900">7</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Pending Requests</span>
                  <span className="font-semibold text-orange-600">{friendRequests.length}</span>
                </div>
              </div>
            </div>

            {/* Sharing Settings */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Sharing Settings</h3>
              <div className="space-y-3">
                <label className="flex items-center justify-between cursor-pointer">
                  <span className="text-sm text-gray-700">Allow friends to see my events</span>
                  <input type="checkbox" className="rounded text-purple-600" defaultChecked />
                </label>
                <label className="flex items-center justify-between cursor-pointer">
                  <span className="text-sm text-gray-700">Receive event invitations</span>
                  <input type="checkbox" className="rounded text-purple-600" defaultChecked />
                </label>
                <label className="flex items-center justify-between cursor-pointer">
                  <span className="text-sm text-gray-700">Share calendar by default</span>
                  <input type="checkbox" className="rounded text-purple-600" />
                </label>
              </div>
            </div>

            {/* Selected Friend Details */}
            {selectedFriend && (
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="font-semibold text-gray-900 mb-4">Calendar Sharing</h3>
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center text-xl">
                    {selectedFriend.avatar}
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{selectedFriend.name}</p>
                    <p className="text-sm text-gray-600">{selectedFriend.username}</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <button className="w-full py-2 px-4 bg-purple-100 text-purple-700 rounded-lg hover:bg-purple-200 transition-colors text-sm">
                    Share Full Calendar
                  </button>
                  <button className="w-full py-2 px-4 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors text-sm">
                    Share Specific Events
                  </button>
                  <button className="w-full py-2 px-4 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm">
                    Manage Permissions
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}