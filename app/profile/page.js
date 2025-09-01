'use client'

import { useState } from 'react'
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar,
  Bell,
  Shield,
  Eye,
  Globe,
  Moon,
  Camera,
  Save,
  LogOut
} from 'lucide-react'

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState('personal')
  const [profileImage, setProfileImage] = useState('👤')
  
  // Sample user data - will be replaced with real data
  const [userData, setUserData] = useState({
    name: 'John Doe',
    email: 'john.doe@example.com',
    username: '@johndoe',
    phone: '(555) 123-4567',
    location: 'Austin, Texas',
    bio: 'Love organizing events and bringing people together!',
    joinDate: 'July 2025'
  })

  const [notifications, setNotifications] = useState({
    eventReminders: true,
    groupInvites: true,
    friendRequests: true,
    eventChanges: true,
    weeklyDigest: false,
    emailNotifications: true,
    pushNotifications: true
  })

  const [privacy, setPrivacy] = useState({
    profileVisibility: 'friends', // public, friends, private
    showEmail: false,
    showPhone: false,
    showLocation: true,
    allowFriendRequests: true,
    showCalendar: 'friends' // public, friends, private
  })

  const inputStyle = {
    color: 'black'
  }

  const handleSave = () => {
    // Save logic here
    alert('Profile updated successfully!')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold text-gray-900">Profile Settings</h1>
            <button className="flex items-center px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors">
              <LogOut className="w-4 h-4 mr-2" />
              Sign Out
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Profile Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-lg p-6">
              {/* Profile Picture */}
              <div className="text-center">
                <div className="w-32 h-32 bg-gray-200 rounded-full mx-auto flex items-center justify-center text-6xl relative">
                  {profileImage}
                  <button className="absolute bottom-0 right-0 p-2 bg-purple-600 text-white rounded-full hover:bg-purple-700 transition-colors">
                    <Camera className="w-4 h-4" />
                  </button>
                </div>
                <h2 className="mt-4 text-xl font-semibold text-gray-900">{userData.name}</h2>
                <p className="text-gray-600">{userData.username}</p>
                <p className="text-sm text-gray-500 mt-2">Member since {userData.joinDate}</p>
              </div>

              {/* Navigation */}
              <div className="mt-8 space-y-2">
                <button
                  onClick={() => setActiveTab('personal')}
                  className={`w-full text-left px-4 py-2 rounded-lg transition-colors flex items-center ${
                    activeTab === 'personal' 
                      ? 'bg-purple-100 text-purple-700' 
                      : 'hover:bg-gray-100 text-gray-700'
                  }`}
                >
                  <User className="w-4 h-4 mr-3" />
                  Personal Info
                </button>
                <button
                  onClick={() => setActiveTab('notifications')}
                  className={`w-full text-left px-4 py-2 rounded-lg transition-colors flex items-center ${
                    activeTab === 'notifications' 
                      ? 'bg-purple-100 text-purple-700' 
                      : 'hover:bg-gray-100 text-gray-700'
                  }`}
                >
                  <Bell className="w-4 h-4 mr-3" />
                  Notifications
                </button>
                <button
                  onClick={() => setActiveTab('privacy')}
                  className={`w-full text-left px-4 py-2 rounded-lg transition-colors flex items-center ${
                    activeTab === 'privacy' 
                      ? 'bg-purple-100 text-purple-700' 
                      : 'hover:bg-gray-100 text-gray-700'
                  }`}
                >
                  <Shield className="w-4 h-4 mr-3" />
                  Privacy
                </button>
                <button
                  onClick={() => setActiveTab('preferences')}
                  className={`w-full text-left px-4 py-2 rounded-lg transition-colors flex items-center ${
                    activeTab === 'preferences' 
                      ? 'bg-purple-100 text-purple-700' 
                      : 'hover:bg-gray-100 text-gray-700'
                  }`}
                >
                  <Globe className="w-4 h-4 mr-3" />
                  Preferences
                </button>
              </div>
            </div>

            {/* Stats */}
            <div className="bg-white rounded-xl shadow-lg p-6 mt-6">
              <h3 className="font-semibold text-gray-900 mb-4">Your Activity</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Groups</span>
                  <span className="font-semibold text-gray-900">5</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Events Created</span>
                  <span className="font-semibold text-gray-900">12</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Friends</span>
                  <span className="font-semibold text-gray-900">24</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Events Attended</span>
                  <span className="font-semibold text-gray-900">38</span>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Personal Info Tab */}
            {activeTab === 'personal' && (
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-6">Personal Information</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={userData.name}
                      onChange={(e) => setUserData({...userData, name: e.target.value})}
                      style={inputStyle}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Username
                    </label>
                    <input
                      type="text"
                      value={userData.username}
                      onChange={(e) => setUserData({...userData, username: e.target.value})}
                      style={inputStyle}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      value={userData.email}
                      onChange={(e) => setUserData({...userData, email: e.target.value})}
                      style={inputStyle}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Phone
                    </label>
                    <input
                      type="tel"
                      value={userData.phone}
                      onChange={(e) => setUserData({...userData, phone: e.target.value})}
                      style={inputStyle}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Location
                    </label>
                    <input
                      type="text"
                      value={userData.location}
                      onChange={(e) => setUserData({...userData, location: e.target.value})}
                      style={inputStyle}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div className="mt-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Bio
                  </label>
                  <textarea
                    rows="4"
                    value={userData.bio}
                    onChange={(e) => setUserData({...userData, bio: e.target.value})}
                    style={inputStyle}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    placeholder="Tell others a bit about yourself..."
                  />
                </div>

                <div className="mt-6 flex justify-end space-x-3">
                  <button className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors">
                    Cancel
                  </button>
                  <button 
                    onClick={handleSave}
                    style={{ backgroundColor: '#7c3aed', color: 'white' }}
                    className="px-6 py-2 rounded-lg hover:opacity-90 transition-opacity flex items-center"
                  >
                    <Save className="w-4 h-4 mr-2" />
                    Save Changes
                  </button>
                </div>
              </div>
            )}

            {/* Notifications Tab */}
            {activeTab === 'notifications' && (
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-6">Notification Settings</h2>
                
                <div className="space-y-6">
                  <div>
                    <h3 className="font-medium text-gray-900 mb-4">Event Notifications</h3>
                    <div className="space-y-3">
                      <label className="flex items-center justify-between cursor-pointer">
                        <div>
                          <span className="text-gray-700">Event Reminders</span>
                          <p className="text-sm text-gray-500">Get notified before events start</p>
                        </div>
                        <input 
                          type="checkbox" 
                          checked={notifications.eventReminders}
                          onChange={(e) => setNotifications({...notifications, eventReminders: e.target.checked})}
                          className="rounded text-purple-600"
                        />
                      </label>
                      <label className="flex items-center justify-between cursor-pointer">
                        <div>
                          <span className="text-gray-700">Event Changes</span>
                          <p className="text-sm text-gray-500">Notifications when event details change</p>
                        </div>
                        <input 
                          type="checkbox" 
                          checked={notifications.eventChanges}
                          onChange={(e) => setNotifications({...notifications, eventChanges: e.target.checked})}
                          className="rounded text-purple-600"
                        />
                      </label>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-medium text-gray-900 mb-4">Social Notifications</h3>
                    <div className="space-y-3">
                      <label className="flex items-center justify-between cursor-pointer">
                        <div>
                          <span className="text-gray-700">Friend Requests</span>
                          <p className="text-sm text-gray-500">When someone wants to connect</p>
                        </div>
                        <input 
                          type="checkbox" 
                          checked={notifications.friendRequests}
                          onChange={(e) => setNotifications({...notifications, friendRequests: e.target.checked})}
                          className="rounded text-purple-600"
                        />
                      </label>
                      <label className="flex items-center justify-between cursor-pointer">
                        <div>
                          <span className="text-gray-700">Group Invites</span>
                          <p className="text-sm text-gray-500">When you're invited to join a group</p>
                        </div>
                        <input 
                          type="checkbox" 
                          checked={notifications.groupInvites}
                          onChange={(e) => setNotifications({...notifications, groupInvites: e.target.checked})}
                          className="rounded text-purple-600"
                        />
                      </label>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-medium text-gray-900 mb-4">Delivery Methods</h3>
                    <div className="space-y-3">
                      <label className="flex items-center justify-between cursor-pointer">
                        <div>
                          <span className="text-gray-700">Email Notifications</span>
                          <p className="text-sm text-gray-500">Receive notifications via email</p>
                        </div>
                        <input 
                          type="checkbox" 
                          checked={notifications.emailNotifications}
                          onChange={(e) => setNotifications({...notifications, emailNotifications: e.target.checked})}
                          className="rounded text-purple-600"
                        />
                      </label>
                      <label className="flex items-center justify-between cursor-pointer">
                        <div>
                          <span className="text-gray-700">Push Notifications</span>
                          <p className="text-sm text-gray-500">Browser push notifications</p>
                        </div>
                        <input 
                          type="checkbox" 
                          checked={notifications.pushNotifications}
                          onChange={(e) => setNotifications({...notifications, pushNotifications: e.target.checked})}
                          className="rounded text-purple-600"
                        />
                      </label>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex justify-end">
                  <button 
                    onClick={handleSave}
                    style={{ backgroundColor: '#7c3aed', color: 'white' }}
                    className="px-6 py-2 rounded-lg hover:opacity-90 transition-opacity"
                  >
                    Save Preferences
                  </button>
                </div>
              </div>
            )}

            {/* Privacy Tab */}
            {activeTab === 'privacy' && (
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-6">Privacy Settings</h2>
                
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Profile Visibility
                    </label>
                    <select
                      value={privacy.profileVisibility}
                      onChange={(e) => setPrivacy({...privacy, profileVisibility: e.target.value})}
                      style={inputStyle}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    >
                      <option value="public">Public - Anyone can see your profile</option>
                      <option value="friends">Friends Only - Only friends can see your profile</option>
                      <option value="private">Private - Nobody can see your profile</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Calendar Visibility
                    </label>
                    <select
                      value={privacy.showCalendar}
                      onChange={(e) => setPrivacy({...privacy, showCalendar: e.target.value})}
                      style={inputStyle}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    >
                      <option value="public">Public - Anyone can see your events</option>
                      <option value="friends">Friends Only - Only friends can see your events</option>
                      <option value="private">Private - Only you can see your events</option>
                    </select>
                  </div>

                  <div>
                    <h3 className="font-medium text-gray-900 mb-4">Information Visibility</h3>
                    <div className="space-y-3">
                      <label className="flex items-center justify-between cursor-pointer">
                        <span className="text-gray-700">Show Email Address</span>
                        <input 
                          type="checkbox" 
                          checked={privacy.showEmail}
                          onChange={(e) => setPrivacy({...privacy, showEmail: e.target.checked})}
                          className="rounded text-purple-600"
                        />
                      </label>
                      <label className="flex items-center justify-between cursor-pointer">
                        <span className="text-gray-700">Show Phone Number</span>
                        <input 
                          type="checkbox" 
                          checked={privacy.showPhone}
                          onChange={(e) => setPrivacy({...privacy, showPhone: e.target.checked})}
                          className="rounded text-purple-600"
                        />
                      </label>
                      <label className="flex items-center justify-between cursor-pointer">
                        <span className="text-gray-700">Show Location</span>
                        <input 
                          type="checkbox" 
                          checked={privacy.showLocation}
                          onChange={(e) => setPrivacy({...privacy, showLocation: e.target.checked})}
                          className="rounded text-purple-600"
                        />
                      </label>
                      <label className="flex items-center justify-between cursor-pointer">
                        <span className="text-gray-700">Allow Friend Requests</span>
                        <input 
                          type="checkbox" 
                          checked={privacy.allowFriendRequests}
                          onChange={(e) => setPrivacy({...privacy, allowFriendRequests: e.target.checked})}
                          className="rounded text-purple-600"
                        />
                      </label>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex justify-end">
                  <button 
                    onClick={handleSave}
                    style={{ backgroundColor: '#7c3aed', color: 'white' }}
                    className="px-6 py-2 rounded-lg hover:opacity-90 transition-opacity"
                  >
                    Save Privacy Settings
                  </button>
                </div>
              </div>
            )}

            {/* Preferences Tab */}
            {activeTab === 'preferences' && (
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-6">App Preferences</h2>
                
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Time Zone
                    </label>
                    <select
                      style={inputStyle}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    >
                      <option>Central Time (US & Canada)</option>
                      <option>Eastern Time (US & Canada)</option>
                      <option>Mountain Time (US & Canada)</option>
                      <option>Pacific Time (US & Canada)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Date Format
                    </label>
                    <select
                      style={inputStyle}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    >
                      <option>MM/DD/YYYY</option>
                      <option>DD/MM/YYYY</option>
                      <option>YYYY-MM-DD</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Week Starts On
                    </label>
                    <select
                      style={inputStyle}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    >
                      <option>Sunday</option>
                      <option>Monday</option>
                    </select>
                  </div>

                  <div>
                    <h3 className="font-medium text-gray-900 mb-4">Display Options</h3>
                    <div className="space-y-3">
                      <label className="flex items-center justify-between cursor-pointer">
                        <div>
                          <span className="text-gray-700">Dark Mode</span>
                          <p className="text-sm text-gray-500">Use dark theme</p>
                        </div>
                        <input type="checkbox" className="rounded text-purple-600" />
                      </label>
                      <label className="flex items-center justify-between cursor-pointer">
                        <div>
                          <span className="text-gray-700">Compact View</span>
                          <p className="text-sm text-gray-500">Show more content in less space</p>
                        </div>
                        <input type="checkbox" className="rounded text-purple-600" />
                      </label>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex justify-end">
                  <button 
                    onClick={handleSave}
                    style={{ backgroundColor: '#7c3aed', color: 'white' }}
                    className="px-6 py-2 rounded-lg hover:opacity-90 transition-opacity"
                  >
                    Save Preferences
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