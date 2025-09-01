import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Calendar, Upload, Users, Target } from 'lucide-react'
import useAppStore from '../store/appStore'

export default function CampaignForm({ variant = 'brief', onClose }) {
  const { register, handleSubmit, formState: { errors } } = useForm()
  const [selectedInfluencers, setSelectedInfluencers] = useState([])
  const addCampaign = useAppStore(state => state.addCampaign)
  const influencers = useAppStore(state => state.influencers)

  const onSubmit = (data) => {
    const campaign = {
      ...data,
      userId: '1',
      status: 'draft',
      influencers: selectedInfluencers,
      keyMetrics: {
        reach: 0,
        engagement: 0,
        clicks: 0,
        conversions: 0
      }
    }
    addCampaign(campaign)
    onClose()
  }

  const toggleInfluencer = (influencerId) => {
    setSelectedInfluencers(prev => 
      prev.includes(influencerId) 
        ? prev.filter(id => id !== influencerId)
        : [...prev, influencerId]
    )
  }

  if (variant === 'tracking') {
    return (
      <div className="card max-w-2xl mx-auto">
        <h2 className="text-2xl font-bold text-text-primary mb-6">Campaign Performance</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center p-4 bg-blue-50 rounded-lg">
            <div className="text-2xl font-bold text-blue-600">125K</div>
            <div className="text-sm text-blue-600">Total Reach</div>
          </div>
          <div className="text-center p-4 bg-green-50 rounded-lg">
            <div className="text-2xl font-bold text-green-600">8.5K</div>
            <div className="text-sm text-green-600">Engagement</div>
          </div>
          <div className="text-center p-4 bg-purple-50 rounded-lg">
            <div className="text-2xl font-bold text-purple-600">2.1K</div>
            <div className="text-sm text-purple-600">Clicks</div>
          </div>
          <div className="text-center p-4 bg-orange-50 rounded-lg">
            <div className="text-2xl font-bold text-orange-600">156</div>
            <div className="text-sm text-orange-600">Conversions</div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="card max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold text-text-primary mb-6">Create Campaign</h2>
      
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-text-primary mb-2">
            Campaign Title *
          </label>
          <input
            {...register('title', { required: 'Campaign title is required' })}
            className="input-field"
            placeholder="Enter campaign title"
          />
          {errors.title && (
            <p className="text-red-500 text-sm mt-1">{errors.title.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-text-primary mb-2">
            Campaign Brief *
          </label>
          <textarea
            {...register('brief', { required: 'Campaign brief is required' })}
            rows={4}
            className="input-field"
            placeholder="Describe your campaign goals, messaging, and requirements..."
          />
          {errors.brief && (
            <p className="text-red-500 text-sm mt-1">{errors.brief.message}</p>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Start Date *
            </label>
            <div className="relative">
              <Calendar className="absolute left-3 top-3 h-5 w-5 text-text-secondary" />
              <input
                {...register('startDate', { required: 'Start date is required' })}
                type="date"
                className="input-field pl-10"
              />
            </div>
            {errors.startDate && (
              <p className="text-red-500 text-sm mt-1">{errors.startDate.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              End Date *
            </label>
            <div className="relative">
              <Calendar className="absolute left-3 top-3 h-5 w-5 text-text-secondary" />
              <input
                {...register('endDate', { required: 'End date is required' })}
                type="date"
                className="input-field pl-10"
              />
            </div>
            {errors.endDate && (
              <p className="text-red-500 text-sm mt-1">{errors.endDate.message}</p>
            )}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-text-primary mb-2">
            Budget
          </label>
          <div className="relative">
            <span className="absolute left-3 top-3 text-text-secondary">$</span>
            <input
              {...register('budget', { valueAsNumber: true })}
              type="number"
              className="input-field pl-8"
              placeholder="5000"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-text-primary mb-2">
            Select Influencers
          </label>
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {influencers.map((influencer) => (
              <div 
                key={influencer.influencerId}
                className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                  selectedInfluencers.includes(influencer.influencerId)
                    ? 'border-primary bg-primary/5'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
                onClick={() => toggleInfluencer(influencer.influencerId)}
              >
                <div className="flex items-center space-x-3">
                  <img 
                    src={influencer.avatar} 
                    alt={influencer.platformUsername}
                    className="h-8 w-8 rounded-full object-cover"
                  />
                  <div>
                    <div className="font-medium text-text-primary">
                      {influencer.platformUsername}
                    </div>
                    <div className="text-sm text-text-secondary">
                      {influencer.followerCount.toLocaleString()} followers • {influencer.engagementRate}% engagement
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex space-x-4">
          <button
            type="submit"
            className="btn-primary flex-1"
          >
            Create Campaign
          </button>
          <button
            type="button"
            onClick={onClose}
            className="btn-secondary"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  )
}