import { useState } from 'react'
import { Heart, ExternalLink, Eye, Users, TrendingUp } from 'lucide-react'
import AuthenticityBadge from './AuthenticityBadge'
import useAppStore from '../store/appStore'

export default function InfluencerCard({ influencer, variant = 'compact' }) {
  const [isBookmarked, setIsBookmarked] = useState(false)
  const vetInfluencer = useAppStore(state => state.vetInfluencer)

  const handleBookmark = () => {
    setIsBookmarked(!isBookmarked)
    if (!isBookmarked) {
      vetInfluencer(influencer.influencerId)
    }
  }

  const formatNumber = (num) => {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M'
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K'
    return num.toString()
  }

  if (variant === 'compact') {
    return (
      <div className="card hover:shadow-lg transition-shadow duration-200">
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-4">
            <img 
              src={influencer.avatar} 
              alt={influencer.platformUsername}
              className="h-12 w-12 rounded-full object-cover"
            />
            <div>
              <h3 className="font-semibold text-text-primary">{influencer.platformUsername}</h3>
              <p className="text-sm text-text-secondary">{influencer.platform}</p>
            </div>
          </div>
          <button
            onClick={handleBookmark}
            className={`p-2 rounded-full transition-colors ${
              isBookmarked ? 'text-red-500 bg-red-50' : 'text-gray-400 hover:text-red-500'
            }`}
          >
            <Heart className={`h-5 w-5 ${isBookmarked ? 'fill-current' : ''}`} />
          </button>
        </div>
        
        <div className="mt-4 grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-lg font-semibold text-text-primary">
              {formatNumber(influencer.followerCount)}
            </div>
            <div className="text-xs text-text-secondary">Followers</div>
          </div>
          <div>
            <div className="text-lg font-semibold text-text-primary">
              {influencer.engagementRate}%
            </div>
            <div className="text-xs text-text-secondary">Engagement</div>
          </div>
          <div>
            <AuthenticityBadge score={influencer.authenticityScore} />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="card hover:shadow-lg transition-shadow duration-200">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-4">
          <img 
            src={influencer.avatar} 
            alt={influencer.platformUsername}
            className="h-16 w-16 rounded-full object-cover"
          />
          <div>
            <h3 className="text-xl font-semibold text-text-primary">{influencer.platformUsername}</h3>
            <p className="text-text-secondary">{influencer.platform}</p>
            <a 
              href={influencer.platformUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-primary hover:text-primary/80 text-sm flex items-center space-x-1 mt-1"
            >
              <span>View Profile</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>
        <button
          onClick={handleBookmark}
          className={`p-2 rounded-full transition-colors ${
            isBookmarked ? 'text-red-500 bg-red-50' : 'text-gray-400 hover:text-red-500'
          }`}
        >
          <Heart className={`h-5 w-5 ${isBookmarked ? 'fill-current' : ''}`} />
        </button>
      </div>

      <p className="text-text-secondary mb-4">{influencer.bio}</p>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
        <div className="text-center">
          <div className="flex items-center justify-center mb-1">
            <Users className="h-4 w-4 text-primary mr-1" />
            <span className="font-semibold text-text-primary">
              {formatNumber(influencer.followerCount)}
            </span>
          </div>
          <div className="text-xs text-text-secondary">Followers</div>
        </div>
        <div className="text-center">
          <div className="flex items-center justify-center mb-1">
            <TrendingUp className="h-4 w-4 text-accent mr-1" />
            <span className="font-semibold text-text-primary">
              {influencer.engagementRate}%
            </span>
          </div>
          <div className="text-xs text-text-secondary">Engagement</div>
        </div>
        <div className="text-center">
          <AuthenticityBadge score={influencer.authenticityScore} />
        </div>
        <div className="text-center">
          <div className="text-sm font-medium text-text-primary">
            {influencer.audienceDemographics.ageRange}
          </div>
          <div className="text-xs text-text-secondary">Age Range</div>
        </div>
      </div>

      <div className="border-t pt-4">
        <h4 className="font-medium text-text-primary mb-2">Audience Demographics</h4>
        <div className="grid grid-cols-2 gap-2 text-sm">
          <div>
            <span className="text-text-secondary">Gender: </span>
            <span className="text-text-primary">{influencer.audienceDemographics.gender}</span>
          </div>
          <div>
            <span className="text-text-secondary">Location: </span>
            <span className="text-text-primary">{influencer.audienceDemographics.location}</span>
          </div>
        </div>
        <div className="mt-2">
          <span className="text-text-secondary">Interests: </span>
          <div className="flex flex-wrap gap-1 mt-1">
            {influencer.audienceDemographics.interests.map((interest, index) => (
              <span 
                key={index}
                className="inline-block bg-primary/10 text-primary text-xs px-2 py-1 rounded"
              >
                {interest}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}