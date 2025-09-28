// Mock data for development
export const mockProjects = [
  {
    projectId: 1,
    creatorId: 'creator1',
    title: 'Sustainable Living Documentary Series',
    description: 'A 6-episode documentary exploring sustainable living practices across different cultures and communities worldwide.',
    concept: 'Educational documentary focusing on environmental consciousness',
    status: 'Funding',
    fundingGoal: 50000,
    currentFunding: 32500,
    startDate: '2024-02-01',
    endDate: '2024-03-15',
    projectedRevenue: 120000,
    loanTerms: {
      interestRate: 12,
      revenueSharePercentage: 15
    },
    aiDraftUrl: 'https://via.placeholder.com/640x360/22c55e/ffffff?text=Sustainable+Living',
    backerCount: 23,
    duration: 45
  },
  {
    projectId: 2,
    creatorId: 'creator2',
    title: 'Tech Startup Pitch Training Course',
    description: 'An online course helping entrepreneurs create compelling pitch videos for their startups.',
    concept: 'Educational content for entrepreneurs',
    status: 'InProgress',
    fundingGoal: 25000,
    currentFunding: 25000,
    startDate: '2024-01-15',
    endDate: '2024-02-28',
    projectedRevenue: 80000,
    loanTerms: {
      interestRate: 10,
      revenueSharePercentage: 20
    },
    aiDraftUrl: 'https://via.placeholder.com/640x360/3b82f6/ffffff?text=Pitch+Training',
    backerCount: 15,
    duration: 30
  },
  {
    projectId: 3,
    creatorId: 'creator3',
    title: 'Local Food Culture Web Series',
    description: 'Showcasing hidden gems of local food culture in small towns across America.',
    concept: 'Food and travel content',
    status: 'Funding',
    fundingGoal: 75000,
    currentFunding: 18750,
    startDate: '2024-03-01',
    endDate: '2024-04-30',
    projectedRevenue: 200000,
    loanTerms: {
      interestRate: 8,
      revenueSharePercentage: 12
    },
    aiDraftUrl: 'https://via.placeholder.com/640x360/f59e0b/ffffff?text=Food+Culture',
    backerCount: 8,
    duration: 60
  },
  {
    projectId: 4,
    creatorId: 'creator4',
    title: 'Mental Health Awareness Campaign',
    description: 'A series of short videos aimed at destigmatizing mental health conversations among young adults.',
    concept: 'Social impact and awareness content',
    status: 'Completed',
    fundingGoal: 30000,
    currentFunding: 30000,
    startDate: '2023-11-01',
    endDate: '2023-12-31',
    projectedRevenue: 60000,
    loanTerms: {
      interestRate: 15,
      revenueSharePercentage: 25
    },
    aiDraftUrl: 'https://via.placeholder.com/640x360/8b5cf6/ffffff?text=Mental+Health',
    backerCount: 42,
    duration: 90
  }
];

export const mockUserInvestments = [
  {
    loanId: 1,
    projectId: 1,
    projectTitle: 'Sustainable Living Documentary Series',
    amount: 5000,
    status: 'Active',
    originationDate: '2024-01-15',
    expectedReturn: 5600,
    revenueSharePercentage: 15,
    currentValue: 5250
  },
  {
    loanId: 2,
    projectId: 4,
    projectTitle: 'Mental Health Awareness Campaign',
    amount: 2000,
    status: 'Repaid',
    originationDate: '2023-11-01',
    expectedReturn: 2300,
    revenueSharePercentage: 25,
    currentValue: 2300
  }
];

export const mockUser = {
  userId: 'user1',
  walletAddress: '0x1234...5678',
  username: 'VideoInvestor',
  creationDate: '2023-10-01',
  reputationScore: 85,
  isCreator: false,
  isLender: true
};