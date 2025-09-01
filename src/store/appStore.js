import { create } from 'zustand'

const useAppStore = create((set, get) => ({
  // User state
  user: {
    userId: '1',
    email: 'user@example.com',
    companyName: 'Acme Corp',
    subscriptionTier: 'Pro',
  },

  // Influencers state
  influencers: [
    {
      influencerId: '1',
      platformUsername: '@sarahstyle',
      platformUrl: 'https://instagram.com/sarahstyle',
      followerCount: 45000,
      engagementRate: 8.5,
      audienceDemographics: {
        ageRange: '18-34',
        gender: '75% Female',
        location: 'US & Canada',
        interests: ['Fashion', 'Lifestyle', 'Beauty']
      },
      authenticityScore: 92,
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150',
      bio: 'Fashion & lifestyle content creator. Authentic recommendations for modern women.',
      platform: 'Instagram'
    },
    {
      influencerId: '2',
      platformUsername: '@techguru_mike',
      platformUrl: 'https://youtube.com/techguru_mike',
      followerCount: 28000,
      engagementRate: 6.8,
      audienceDemographics: {
        ageRange: '25-45',
        gender: '80% Male',
        location: 'Global',
        interests: ['Technology', 'Gaming', 'Reviews']
      },
      authenticityScore: 88,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
      bio: 'Tech reviewer and early adopter. Honest reviews for fellow tech enthusiasts.',
      platform: 'YouTube'
    },
    {
      influencerId: '3',
      platformUsername: '@fitnessjenny',
      platformUrl: 'https://tiktok.com/@fitnessjenny',
      followerCount: 67000,
      engagementRate: 12.3,
      audienceDemographics: {
        ageRange: '20-35',
        gender: '65% Female',
        location: 'US',
        interests: ['Fitness', 'Health', 'Nutrition']
      },
      authenticityScore: 95,
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150',
      bio: 'Certified trainer sharing daily workouts and healthy living tips.',
      platform: 'TikTok'
    }
  ],

  // Campaigns state
  campaigns: [
    {
      campaignId: '1',
      userId: '1',
      title: 'Summer Fashion Collection',
      brief: 'Promote our new summer collection with authentic lifestyle content',
      startDate: '2024-06-01',
      endDate: '2024-06-30',
      status: 'active',
      keyMetrics: {
        reach: 125000,
        engagement: 8500,
        clicks: 2100,
        conversions: 156
      },
      influencers: ['1', '3'],
      budget: 5000
    },
    {
      campaignId: '2',
      userId: '1',
      title: 'Tech Product Launch',
      brief: 'Introduce our new smartphone with honest reviews and demonstrations',
      startDate: '2024-05-15',
      endDate: '2024-06-15',
      status: 'completed',
      keyMetrics: {
        reach: 89000,
        engagement: 6200,
        clicks: 1800,
        conversions: 234
      },
      influencers: ['2'],
      budget: 3000
    }
  ],

  // Vetted influencers
  vettedInfluencers: [
    {
      vettingId: '1',
      userId: '1',
      influencerId: '1',
      vettingTimestamp: '2024-05-01T10:00:00Z',
      authenticityScore: 92
    }
  ],

  // Search filters
  searchFilters: {
    platform: '',
    minFollowers: 1000,
    maxFollowers: 100000,
    engagementRate: 5,
    demographics: '',
    interests: []
  },

  // Actions
  updateSearchFilters: (filters) => set((state) => ({
    searchFilters: { ...state.searchFilters, ...filters }
  })),

  addCampaign: (campaign) => set((state) => ({
    campaigns: [...state.campaigns, { ...campaign, campaignId: Date.now().toString() }]
  })),

  updateCampaign: (campaignId, updates) => set((state) => ({
    campaigns: state.campaigns.map(campaign =>
      campaign.campaignId === campaignId ? { ...campaign, ...updates } : campaign
    )
  })),

  vetInfluencer: (influencerId) => set((state) => ({
    vettedInfluencers: [...state.vettedInfluencers, {
      vettingId: Date.now().toString(),
      userId: state.user.userId,
      influencerId,
      vettingTimestamp: new Date().toISOString(),
      authenticityScore: state.influencers.find(inf => inf.influencerId === influencerId)?.authenticityScore || 0
    }]
  })),

  // Computed getters
  getInfluencerById: (id) => get().influencers.find(inf => inf.influencerId === id),
  getCampaignById: (id) => get().campaigns.find(camp => camp.campaignId === id),
  getFilteredInfluencers: () => {
    const { influencers, searchFilters } = get()
    return influencers.filter(influencer => {
      if (searchFilters.platform && influencer.platform !== searchFilters.platform) return false
      if (influencer.followerCount < searchFilters.minFollowers) return false
      if (influencer.followerCount > searchFilters.maxFollowers) return false
      if (influencer.engagementRate < searchFilters.engagementRate) return false
      return true
    })
  }
}))

export default useAppStore