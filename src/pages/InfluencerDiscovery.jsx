import { useState } from 'react'
import { Search, Filter, Sliders } from 'lucide-react'
import InfluencerCard from '../components/InfluencerCard'
import useAppStore from '../store/appStore'

export default function InfluencerDiscovery() {
  const [searchQuery, setSearchQuery] = useState('')
  const [showFilters, setShowFilters] = useState(false)
  
  const { 
    searchFilters, 
    updateSearchFilters, 
    getFilteredInfluencers 
  } = useAppStore()
  
  const filteredInfluencers = getFilteredInfluencers()

  const handleFilterChange = (key, value) => {
    updateSearchFilters({ [key]: value })
  }

  const platforms = ['Instagram', 'YouTube', 'TikTok', 'Twitter']
  const interests = ['Fashion', 'Technology', 'Fitness', 'Beauty', 'Gaming', 'Food', 'Travel', 'Lifestyle']

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-text-primary">Influencer Discovery</h1>
        <p className="text-text-secondary mt-2">
          Find and vet the perfect micro-influencers for your campaigns
        </p>
      </div>

      {/* Search and Filters */}
      <div className="card">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-3 h-5 w-5 text-text-secondary" />
            <input
              type="text"
              placeholder="Search influencers by username, niche, or keywords..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input-field pl-10"
            />
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`btn-secondary flex items-center space-x-2 ${showFilters ? 'bg-primary/10' : ''}`}
          >
            <Filter className="h-5 w-5" />
            <span>Filters</span>
          </button>
        </div>

        {showFilters && (
          <div className="mt-6 pt-6 border-t border-gray-200 animate-slide-up">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Platform
                </label>
                <select
                  value={searchFilters.platform}
                  onChange={(e) => handleFilterChange('platform', e.target.value)}
                  className="input-field"
                >
                  <option value="">All Platforms</option>
                  {platforms.map(platform => (
                    <option key={platform} value={platform}>{platform}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Min Followers
                </label>
                <input
                  type="number"
                  value={searchFilters.minFollowers}
                  onChange={(e) => handleFilterChange('minFollowers', parseInt(e.target.value) || 0)}
                  className="input-field"
                  placeholder="1000"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Max Followers
                </label>
                <input
                  type="number"
                  value={searchFilters.maxFollowers}
                  onChange={(e) => handleFilterChange('maxFollowers', parseInt(e.target.value) || 100000)}
                  className="input-field"
                  placeholder="100000"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Min Engagement Rate
                </label>
                <div className="flex items-center space-x-2">
                  <input
                    type="range"
                    min="0"
                    max="20"
                    step="0.5"
                    value={searchFilters.engagementRate}
                    onChange={(e) => handleFilterChange('engagementRate', parseFloat(e.target.value))}
                    className="flex-1"
                  />
                  <span className="text-sm text-text-secondary w-12">
                    {searchFilters.engagementRate}%
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-4">
              <label className="block text-sm font-medium text-text-primary mb-2">
                Interests
              </label>
              <div className="flex flex-wrap gap-2">
                {interests.map(interest => (
                  <button
                    key={interest}
                    onClick={() => {
                      const currentInterests = searchFilters.interests || []
                      const newInterests = currentInterests.includes(interest)
                        ? currentInterests.filter(i => i !== interest)
                        : [...currentInterests, interest]
                      handleFilterChange('interests', newInterests)
                    }}
                    className={`px-3 py-1 rounded-full text-sm transition-colors ${
                      (searchFilters.interests || []).includes(interest)
                        ? 'bg-primary text-white'
                        : 'bg-gray-100 text-text-secondary hover:bg-gray-200'
                    }`}
                  >
                    {interest}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Results */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-text-primary">
            {filteredInfluencers.length} Influencers Found
          </h2>
          <div className="flex items-center space-x-2">
            <Sliders className="h-4 w-4 text-text-secondary" />
            <select className="text-sm border border-gray-200 rounded px-2 py-1">
              <option>Sort by Relevance</option>
              <option>Sort by Followers</option>
              <option>Sort by Engagement Rate</option>
              <option>Sort by Authenticity Score</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredInfluencers.map((influencer) => (
            <InfluencerCard 
              key={influencer.influencerId} 
              influencer={influencer} 
              variant="detailed" 
            />
          ))}
        </div>

        {filteredInfluencers.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold text-text-primary mb-2">
              No influencers found
            </h3>
            <p className="text-text-secondary">
              Try adjusting your filters or search terms to find more results.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}