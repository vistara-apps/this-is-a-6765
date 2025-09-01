import { useState } from 'react'
import { Plus, Calendar, Users, TrendingUp } from 'lucide-react'
import CampaignForm from '../components/CampaignForm'
import useAppStore from '../store/appStore'

export default function CampaignManager() {
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [selectedTab, setSelectedTab] = useState('all')
  const campaigns = useAppStore(state => state.campaigns)
  const getInfluencerById = useAppStore(state => state.getInfluencerById)

  const filteredCampaigns = campaigns.filter(campaign => {
    if (selectedTab === 'all') return true
    return campaign.status === selectedTab
  })

  const statusColors = {
    active: 'bg-green-100 text-green-800',
    draft: 'bg-yellow-100 text-yellow-800',
    completed: 'bg-blue-100 text-blue-800',
    paused: 'bg-gray-100 text-gray-800'
  }

  if (showCreateForm) {
    return (
      <div className="space-y-6">
        <CampaignForm onClose={() => setShowCreateForm(false)} />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-text-primary">Campaign Manager</h1>
          <p className="text-text-secondary mt-2">
            Create, manage, and track your influencer campaigns
          </p>
        </div>
        <button
          onClick={() => setShowCreateForm(true)}
          className="btn-primary flex items-center space-x-2"
        >
          <Plus className="h-5 w-5" />
          <span>Create Campaign</span>
        </button>
      </div>

      {/* Tabs */}
      <div className="card">
        <div className="flex space-x-1">
          {[
            { key: 'all', label: 'All Campaigns', count: campaigns.length },
            { key: 'active', label: 'Active', count: campaigns.filter(c => c.status === 'active').length },
            { key: 'draft', label: 'Draft', count: campaigns.filter(c => c.status === 'draft').length },
            { key: 'completed', label: 'Completed', count: campaigns.filter(c => c.status === 'completed').length }
          ].map(tab => (
            <button
              key={tab.key}
              onClick={() => setSelectedTab(tab.key)}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                selectedTab === tab.key
                  ? 'bg-primary text-white'
                  : 'text-text-secondary hover:text-text-primary hover:bg-gray-100'
              }`}
            >
              {tab.label} ({tab.count})
            </button>
          ))}
        </div>
      </div>

      {/* Campaign List */}
      <div className="space-y-4">
        {filteredCampaigns.map((campaign) => (
          <div key={campaign.campaignId} className="card">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <h3 className="text-xl font-semibold text-text-primary">
                    {campaign.title}
                  </h3>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[campaign.status]}`}>
                    {campaign.status}
                  </span>
                </div>
                <p className="text-text-secondary mb-3">{campaign.brief}</p>
                
                <div className="flex items-center space-x-6 text-sm text-text-secondary">
                  <div className="flex items-center space-x-1">
                    <Calendar className="h-4 w-4" />
                    <span>{campaign.startDate} - {campaign.endDate}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Users className="h-4 w-4" />
                    <span>{campaign.influencers?.length || 0} influencers</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <TrendingUp className="h-4 w-4" />
                    <span>${campaign.budget?.toLocaleString() || 0} budget</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Campaign Metrics */}
            {campaign.keyMetrics && (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                <div className="text-center p-3 bg-blue-50 rounded-lg">
                  <div className="text-lg font-semibold text-blue-600">
                    {(campaign.keyMetrics.reach / 1000).toFixed(0)}K
                  </div>
                  <div className="text-xs text-blue-600">Reach</div>
                </div>
                <div className="text-center p-3 bg-green-50 rounded-lg">
                  <div className="text-lg font-semibold text-green-600">
                    {campaign.keyMetrics.engagement.toLocaleString()}
                  </div>
                  <div className="text-xs text-green-600">Engagement</div>
                </div>
                <div className="text-center p-3 bg-purple-50 rounded-lg">
                  <div className="text-lg font-semibold text-purple-600">
                    {campaign.keyMetrics.clicks.toLocaleString()}
                  </div>
                  <div className="text-xs text-purple-600">Clicks</div>
                </div>
                <div className="text-center p-3 bg-orange-50 rounded-lg">
                  <div className="text-lg font-semibold text-orange-600">
                    {campaign.keyMetrics.conversions}
                  </div>
                  <div className="text-xs text-orange-600">Conversions</div>
                </div>
              </div>
            )}

            {/* Assigned Influencers */}
            {campaign.influencers && campaign.influencers.length > 0 && (
              <div>
                <h4 className="font-medium text-text-primary mb-2">Assigned Influencers</h4>
                <div className="flex flex-wrap gap-2">
                  {campaign.influencers.map((influencerId) => {
                    const influencer = getInfluencerById(influencerId)
                    if (!influencer) return null
                    return (
                      <div 
                        key={influencerId}
                        className="flex items-center space-x-2 bg-gray-50 rounded-full px-3 py-1"
                      >
                        <img 
                          src={influencer.avatar} 
                          alt={influencer.platformUsername}
                          className="h-6 w-6 rounded-full object-cover"
                        />
                        <span className="text-sm text-text-primary">
                          {influencer.platformUsername}
                        </span>
                      </div>
                    )
                  })}
                </div>
              </div>
            )}
          </div>
        ))}

        {filteredCampaigns.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">📋</div>
            <h3 className="text-xl font-semibold text-text-primary mb-2">
              No campaigns found
            </h3>
            <p className="text-text-secondary mb-4">
              {selectedTab === 'all' 
                ? "You haven't created any campaigns yet." 
                : `No ${selectedTab} campaigns found.`}
            </p>
            <button
              onClick={() => setShowCreateForm(true)}
              className="btn-primary"
            >
              Create Your First Campaign
            </button>
          </div>
        )}
      </div>
    </div>
  )
}