import { TrendingUp, Users, Target, DollarSign } from 'lucide-react'
import MetricsChart from '../components/MetricsChart'
import InfluencerCard from '../components/InfluencerCard'
import useAppStore from '../store/appStore'

export default function Dashboard() {
  const campaigns = useAppStore(state => state.campaigns)
  const influencers = useAppStore(state => state.influencers)

  const activeCampaigns = campaigns.filter(c => c.status === 'active')
  const totalReach = campaigns.reduce((sum, c) => sum + (c.keyMetrics?.reach || 0), 0)
  const totalConversions = campaigns.reduce((sum, c) => sum + (c.keyMetrics?.conversions || 0), 0)
  const totalBudget = campaigns.reduce((sum, c) => sum + (c.budget || 0), 0)

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-text-primary">Dashboard</h1>
        <p className="text-text-secondary mt-2">
          Welcome back! Here's what's happening with your influencer campaigns.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm">Active Campaigns</p>
              <p className="text-2xl font-bold text-text-primary">{activeCampaigns.length}</p>
            </div>
            <div className="p-3 bg-blue-100 rounded-lg">
              <Target className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm">Total Reach</p>
              <p className="text-2xl font-bold text-text-primary">
                {(totalReach / 1000).toFixed(0)}K
              </p>
            </div>
            <div className="p-3 bg-green-100 rounded-lg">
              <TrendingUp className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm">Conversions</p>
              <p className="text-2xl font-bold text-text-primary">{totalConversions}</p>
            </div>
            <div className="p-3 bg-purple-100 rounded-lg">
              <Users className="h-6 w-6 text-purple-600" />
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm">Total Budget</p>
              <p className="text-2xl font-bold text-text-primary">
                ${totalBudget.toLocaleString()}
              </p>
            </div>
            <div className="p-3 bg-orange-100 rounded-lg">
              <DollarSign className="h-6 w-6 text-orange-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="text-xl font-semibold text-text-primary mb-4">Reach Over Time</h3>
          <MetricsChart variant="line" metric="reach" />
        </div>

        <div className="card">
          <h3 className="text-xl font-semibold text-text-primary mb-4">Engagement Metrics</h3>
          <MetricsChart variant="bar" metric="engagement" />
        </div>
      </div>

      {/* Recent Activities */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="card">
            <h3 className="text-xl font-semibold text-text-primary mb-4">Active Campaigns</h3>
            <div className="space-y-4">
              {activeCampaigns.map((campaign) => (
                <div key={campaign.campaignId} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-text-primary">{campaign.title}</h4>
                    <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">
                      {campaign.status}
                    </span>
                  </div>
                  <p className="text-sm text-text-secondary mb-3">{campaign.brief}</p>
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <div className="font-semibold text-text-primary">
                        {(campaign.keyMetrics?.reach / 1000).toFixed(0)}K
                      </div>
                      <div className="text-xs text-text-secondary">Reach</div>
                    </div>
                    <div>
                      <div className="font-semibold text-text-primary">
                        {campaign.keyMetrics?.engagement.toLocaleString()}
                      </div>
                      <div className="text-xs text-text-secondary">Engagement</div>
                    </div>
                    <div>
                      <div className="font-semibold text-text-primary">
                        {campaign.keyMetrics?.conversions}
                      </div>
                      <div className="text-xs text-text-secondary">Conversions</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div>
          <div className="card">
            <h3 className="text-xl font-semibold text-text-primary mb-4">Top Influencers</h3>
            <div className="space-y-4">
              {influencers.slice(0, 3).map((influencer) => (
                <InfluencerCard 
                  key={influencer.influencerId} 
                  influencer={influencer} 
                  variant="compact" 
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}