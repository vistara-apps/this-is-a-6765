import { Download, TrendingUp, Users, DollarSign, Target } from 'lucide-react'
import MetricsChart from '../components/MetricsChart'
import useAppStore from '../store/appStore'

export default function Analytics() {
  const campaigns = useAppStore(state => state.campaigns)
  const influencers = useAppStore(state => state.influencers)

  // Calculate analytics data
  const totalReach = campaigns.reduce((sum, c) => sum + (c.keyMetrics?.reach || 0), 0)
  const totalEngagement = campaigns.reduce((sum, c) => sum + (c.keyMetrics?.engagement || 0), 0)
  const totalConversions = campaigns.reduce((sum, c) => sum + (c.keyMetrics?.conversions || 0), 0)
  const totalSpend = campaigns.reduce((sum, c) => sum + (c.budget || 0), 0)
  const avgEngagementRate = influencers.reduce((sum, i) => sum + i.engagementRate, 0) / influencers.length
  const costPerConversion = totalConversions > 0 ? totalSpend / totalConversions : 0

  const performanceData = [
    { name: 'Jan', reach: 45000, engagement: 3200, conversions: 280, spend: 4500 },
    { name: 'Feb', reach: 52000, engagement: 4100, conversions: 320, spend: 5200 },
    { name: 'Mar', reach: 48000, engagement: 3800, conversions: 295, spend: 4800 },
    { name: 'Apr', reach: 61000, engagement: 4900, conversions: 380, spend: 6100 },
    { name: 'May', reach: 58000, engagement: 4600, conversions: 365, spend: 5800 },
    { name: 'Jun', reach: 67000, engagement: 5300, conversions: 420, spend: 6700 },
  ]

  const topPerformers = influencers
    .sort((a, b) => b.engagementRate - a.engagementRate)
    .slice(0, 5)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-text-primary">Analytics</h1>
          <p className="text-text-secondary mt-2">
            Comprehensive insights into your influencer marketing performance
          </p>
        </div>
        <button className="btn-secondary flex items-center space-x-2">
          <Download className="h-5 w-5" />
          <span>Export Report</span>
        </button>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm">Total Reach</p>
              <p className="text-2xl font-bold text-text-primary">
                {(totalReach / 1000).toFixed(0)}K
              </p>
              <p className="text-green-600 text-sm">+12.5% vs last month</p>
            </div>
            <div className="p-3 bg-blue-100 rounded-lg">
              <TrendingUp className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm">Total Engagement</p>
              <p className="text-2xl font-bold text-text-primary">
                {(totalEngagement / 1000).toFixed(1)}K
              </p>
              <p className="text-green-600 text-sm">+8.3% vs last month</p>
            </div>
            <div className="p-3 bg-green-100 rounded-lg">
              <Users className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm">Conversions</p>
              <p className="text-2xl font-bold text-text-primary">{totalConversions}</p>
              <p className="text-green-600 text-sm">+15.2% vs last month</p>
            </div>
            <div className="p-3 bg-purple-100 rounded-lg">
              <Target className="h-6 w-6 text-purple-600" />
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm">Cost per Conversion</p>
              <p className="text-2xl font-bold text-text-primary">
                ${costPerConversion.toFixed(2)}
              </p>
              <p className="text-red-600 text-sm">+2.1% vs last month</p>
            </div>
            <div className="p-3 bg-orange-100 rounded-lg">
              <DollarSign className="h-6 w-6 text-orange-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Performance Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="text-xl font-semibold text-text-primary mb-4">Reach Trends</h3>
          <MetricsChart variant="line" metric="reach" data={performanceData} />
        </div>

        <div className="card">
          <h3 className="text-xl font-semibold text-text-primary mb-4">Conversion Trends</h3>
          <MetricsChart variant="bar" metric="conversions" data={performanceData} />
        </div>
      </div>

      {/* Detailed Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="card">
            <h3 className="text-xl font-semibold text-text-primary mb-4">Campaign Performance</h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 font-medium text-text-secondary">Campaign</th>
                    <th className="text-left py-3 px-4 font-medium text-text-secondary">Reach</th>
                    <th className="text-left py-3 px-4 font-medium text-text-secondary">Engagement</th>
                    <th className="text-left py-3 px-4 font-medium text-text-secondary">Conversions</th>
                    <th className="text-left py-3 px-4 font-medium text-text-secondary">ROI</th>
                  </tr>
                </thead>
                <tbody>
                  {campaigns.map((campaign) => {
                    const roi = campaign.budget > 0 && campaign.keyMetrics?.conversions > 0 
                      ? ((campaign.keyMetrics.conversions * 50 - campaign.budget) / campaign.budget * 100).toFixed(1)
                      : '0.0'
                    
                    return (
                      <tr key={campaign.campaignId} className="border-b border-gray-100">
                        <td className="py-3 px-4">
                          <div>
                            <div className="font-medium text-text-primary">{campaign.title}</div>
                            <div className="text-sm text-text-secondary">{campaign.status}</div>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-text-primary">
                          {campaign.keyMetrics ? (campaign.keyMetrics.reach / 1000).toFixed(0) + 'K' : '0'}
                        </td>
                        <td className="py-3 px-4 text-text-primary">
                          {campaign.keyMetrics ? campaign.keyMetrics.engagement.toLocaleString() : '0'}
                        </td>
                        <td className="py-3 px-4 text-text-primary">
                          {campaign.keyMetrics ? campaign.keyMetrics.conversions : '0'}
                        </td>
                        <td className="py-3 px-4">
                          <span className={`font-medium ${roi > 0 ? 'text-green-600' : 'text-red-600'}`}>
                            {roi}%
                          </span>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div>
          <div className="card">
            <h3 className="text-xl font-semibold text-text-primary mb-4">Top Performers</h3>
            <div className="space-y-4">
              {topPerformers.map((influencer, index) => (
                <div key={influencer.influencerId} className="flex items-center space-x-3">
                  <div className="flex-shrink-0 w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                    <span className="text-sm font-medium text-primary">#{index + 1}</span>
                  </div>
                  <img 
                    src={influencer.avatar} 
                    alt={influencer.platformUsername}
                    className="h-10 w-10 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <div className="font-medium text-text-primary">
                      {influencer.platformUsername}
                    </div>
                    <div className="text-sm text-text-secondary">
                      {influencer.engagementRate}% engagement
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card mt-6">
            <h3 className="text-xl font-semibold text-text-primary mb-4">Quick Stats</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-text-secondary">Avg. Engagement Rate</span>
                <span className="font-medium text-text-primary">
                  {avgEngagementRate.toFixed(1)}%
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Active Campaigns</span>
                <span className="font-medium text-text-primary">
                  {campaigns.filter(c => c.status === 'active').length}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Total Influencers</span>
                <span className="font-medium text-text-primary">{influencers.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Total Budget</span>
                <span className="font-medium text-text-primary">
                  ${totalSpend.toLocaleString()}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}