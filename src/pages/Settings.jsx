import { useState } from 'react'
import { User, CreditCard, Bell, Shield, HelpCircle } from 'lucide-react'
import useAppStore from '../store/appStore'

export default function Settings() {
  const [activeTab, setActiveTab] = useState('profile')
  const user = useAppStore(state => state.user)

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'billing', label: 'Billing', icon: CreditCard },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'help', label: 'Help', icon: HelpCircle },
  ]

  const subscriptionPlans = [
    {
      name: 'Free',
      price: '$0',
      features: ['5 influencer searches', '1 active campaign', 'Basic analytics'],
      current: false
    },
    {
      name: 'Starter',
      price: '$49',
      features: ['10 influencer searches', '2 active campaigns', 'Standard analytics', 'Email support'],
      current: false
    },
    {
      name: 'Pro',
      price: '$99',
      features: ['50 influencer searches', '10 active campaigns', 'Advanced analytics', 'Priority support', 'API access'],
      current: true
    }
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-text-primary">Settings</h1>
        <p className="text-text-secondary mt-2">
          Manage your account settings and preferences
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="card">
            <nav className="space-y-1">
              {tabs.map((tab) => {
                const Icon = tab.icon
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center space-x-3 px-3 py-2 text-left rounded-md transition-colors ${
                      activeTab === tab.id
                        ? 'bg-primary text-white'
                        : 'text-text-secondary hover:text-text-primary hover:bg-gray-50'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                    <span>{tab.label}</span>
                  </button>
                )
              })}
            </nav>
          </div>
        </div>

        {/* Content */}
        <div className="lg:col-span-3">
          {activeTab === 'profile' && (
            <div className="card">
              <h2 className="text-2xl font-semibold text-text-primary mb-6">Profile Settings</h2>
              
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-2">
                      Company Name
                    </label>
                    <input
                      type="text"
                      defaultValue={user.companyName}
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      defaultValue={user.email}
                      className="input-field"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Industry
                  </label>
                  <select className="input-field">
                    <option>Fashion & Beauty</option>
                    <option>Technology</option>
                    <option>Health & Fitness</option>
                    <option>Food & Beverage</option>
                    <option>Travel & Hospitality</option>
                    <option>Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Company Description
                  </label>
                  <textarea
                    rows={4}
                    className="input-field"
                    placeholder="Tell us about your company and target audience..."
                  />
                </div>

                <button type="submit" className="btn-primary">
                  Save Changes
                </button>
              </form>
            </div>
          )}

          {activeTab === 'billing' && (
            <div className="space-y-6">
              <div className="card">
                <h2 className="text-2xl font-semibold text-text-primary mb-6">Current Plan</h2>
                
                <div className="bg-primary/10 border border-primary/20 rounded-lg p-6 mb-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-xl font-semibold text-text-primary">Pro Plan</h3>
                      <p className="text-text-secondary">$99/month</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-text-secondary">Next billing date</p>
                      <p className="font-medium text-text-primary">July 15, 2024</p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {subscriptionPlans.map((plan) => (
                    <div
                      key={plan.name}
                      className={`border rounded-lg p-6 ${
                        plan.current ? 'border-primary bg-primary/5' : 'border-gray-200'
                      }`}
                    >
                      <div className="text-center mb-4">
                        <h3 className="text-lg font-semibold text-text-primary">{plan.name}</h3>
                        <div className="text-2xl font-bold text-text-primary mt-2">
                          {plan.price}
                          <span className="text-sm font-normal text-text-secondary">/month</span>
                        </div>
                      </div>
                      
                      <ul className="space-y-2 mb-6">
                        {plan.features.map((feature, index) => (
                          <li key={index} className="text-sm text-text-secondary flex items-center">
                            <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                            {feature}
                          </li>
                        ))}
                      </ul>

                      <button
                        className={`w-full py-2 rounded-md font-medium transition-colors ${
                          plan.current
                            ? 'bg-gray-100 text-text-secondary cursor-not-allowed'
                            : 'bg-primary text-white hover:bg-primary/90'
                        }`}
                        disabled={plan.current}
                      >
                        {plan.current ? 'Current Plan' : 'Upgrade'}
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="card">
                <h3 className="text-xl font-semibold text-text-primary mb-4">Payment Method</h3>
                <div className="flex items-center space-x-4 p-4 border border-gray-200 rounded-lg">
                  <div className="w-12 h-8 bg-blue-600 rounded flex items-center justify-center">
                    <span className="text-white text-xs font-bold">VISA</span>
                  </div>
                  <div>
                    <p className="font-medium text-text-primary">•••• •••• •••• 4242</p>
                    <p className="text-sm text-text-secondary">Expires 12/25</p>
                  </div>
                  <button className="ml-auto text-primary hover:text-primary/80">
                    Update
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="card">
              <h2 className="text-2xl font-semibold text-text-primary mb-6">Notification Preferences</h2>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-medium text-text-primary mb-4">Email Notifications</h3>
                  <div className="space-y-3">
                    {[
                      'Campaign performance updates',
                      'New influencer matches',
                      'Weekly analytics summary',
                      'System updates and maintenance',
                      'Marketing tips and best practices'
                    ].map((notification, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <span className="text-text-primary">{notification}</span>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input type="checkbox" className="sr-only peer" defaultChecked={index < 3} />
                          <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                        </label>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-medium text-text-primary mb-4">Push Notifications</h3>
                  <div className="space-y-3">
                    {[
                      'Campaign status changes',
                      'Influencer responses',
                      'Important account updates'
                    ].map((notification, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <span className="text-text-primary">{notification}</span>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input type="checkbox" className="sr-only peer" defaultChecked />
                          <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                        </label>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'security' && (
            <div className="card">
              <h2 className="text-2xl font-semibold text-text-primary mb-6">Security Settings</h2>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-medium text-text-primary mb-4">Change Password</h3>
                  <form className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-text-primary mb-2">
                        Current Password
                      </label>
                      <input type="password" className="input-field" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-text-primary mb-2">
                        New Password
                      </label>
                      <input type="password" className="input-field" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-text-primary mb-2">
                        Confirm New Password
                      </label>
                      <input type="password" className="input-field" />
                    </div>
                    <button type="submit" className="btn-primary">
                      Update Password
                    </button>
                  </form>
                </div>

                <div className="border-t pt-6">
                  <h3 className="text-lg font-medium text-text-primary mb-4">Two-Factor Authentication</h3>
                  <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div>
                      <p className="font-medium text-text-primary">SMS Authentication</p>
                      <p className="text-sm text-text-secondary">
                        Add an extra layer of security to your account
                      </p>
                    </div>
                    <button className="btn-secondary">
                      Enable
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'help' && (
            <div className="card">
              <h2 className="text-2xl font-semibold text-text-primary mb-6">Help & Support</h2>
              
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="border border-gray-200 rounded-lg p-6">
                    <h3 className="text-lg font-medium text-text-primary mb-2">Documentation</h3>
                    <p className="text-text-secondary mb-4">
                      Learn how to use all features of InfluencerMatch AI
                    </p>
                    <button className="text-primary hover:text-primary/80">
                      View Docs →
                    </button>
                  </div>
                  
                  <div className="border border-gray-200 rounded-lg p-6">
                    <h3 className="text-lg font-medium text-text-primary mb-2">Video Tutorials</h3>
                    <p className="text-text-secondary mb-4">
                      Watch step-by-step guides for campaign creation
                    </p>
                    <button className="text-primary hover:text-primary/80">
                      Watch Videos →
                    </button>
                  </div>
                </div>

                <div className="border border-gray-200 rounded-lg p-6">
                  <h3 className="text-lg font-medium text-text-primary mb-4">Contact Support</h3>
                  <form className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-text-primary mb-2">
                        Subject
                      </label>
                      <input type="text" className="input-field" placeholder="How can we help?" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-text-primary mb-2">
                        Message
                      </label>
                      <textarea 
                        rows={4} 
                        className="input-field" 
                        placeholder="Describe your question or issue..."
                      />
                    </div>
                    <button type="submit" className="btn-primary">
                      Send Message
                    </button>
                  </form>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}