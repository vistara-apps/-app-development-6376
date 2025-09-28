import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Modal } from '../components/ui/Modal';
import { ProgressBar } from '../components/ui/ProgressBar';
import { Avatar } from '../components/ui/Avatar';
import { usePaymentContext } from '../hooks/usePaymentContext';
import { 
  Play, 
  DollarSign, 
  Calendar, 
  Users, 
  TrendingUp,
  Share2,
  Heart,
  AlertCircle,
  CheckCircle,
  ArrowLeft
} from 'lucide-react';
import { mockProjects } from '../data/mockData';

export function ProjectDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { createSession } = usePaymentContext();
  
  const [isInvestModalOpen, setIsInvestModalOpen] = useState(false);
  const [investmentAmount, setInvestmentAmount] = useState('');
  const [isInvesting, setIsInvesting] = useState(false);
  const [paid, setPaid] = useState(false);

  // In a real app, this would fetch from API
  const project = mockProjects.find(p => p.projectId === parseInt(id));

  if (!project) {
    return (
      <div className="container py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-text-primary mb-2">Project not found</h1>
          <Button onClick={() => navigate('/marketplace')}>
            Back to Marketplace
          </Button>
        </div>
      </div>
    );
  }

  const fundingProgress = (project.currentFunding / project.fundingGoal) * 100;
  const daysLeft = Math.max(0, Math.ceil((new Date(project.endDate) - new Date()) / (1000 * 60 * 60 * 24)));
  const remainingAmount = project.fundingGoal - project.currentFunding;

  const handleInvest = async () => {
    if (!investmentAmount || isInvesting) return;
    
    setIsInvesting(true);
    try {
      await createSession(`$${parseFloat(investmentAmount) / 1000}`); // Convert to appropriate amount
      setPaid(true);
      setIsInvestModalOpen(false);
      setInvestmentAmount('');
      // In a real app, update the project funding
    } catch (error) {
      console.error('Investment failed:', error);
    } finally {
      setIsInvesting(false);
    }
  };

  return (
    <div className="container py-8">
      {/* Back Button */}
      <Button 
        variant="outline" 
        onClick={() => navigate('/marketplace')}
        className="mb-6"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Marketplace
      </Button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2">
          {/* Project Header */}
          <Card className="mb-6">
            <CardContent className="p-0">
              {/* Video/Image */}
              <div className="relative h-64 md:h-96 bg-gradient-to-br from-primary to-accent rounded-t-lg">
                {project.aiDraftUrl ? (
                  <img 
                    src={project.aiDraftUrl} 
                    alt={project.title}
                    className="w-full h-full object-cover rounded-t-lg"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <Play className="w-16 h-16 text-white opacity-80" />
                  </div>
                )}
                
                {/* Status Badge */}
                <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-sm font-medium ${
                  project.status === 'Funding' ? 'bg-accent text-white' :
                  project.status === 'InProgress' ? 'bg-yellow-500 text-white' :
                  project.status === 'Completed' ? 'bg-green-500 text-white' :
                  'bg-gray-500 text-white'
                }`}>
                  {project.status}
                </div>

                {/* Play Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <button className="bg-white/20 hover:bg-white/30 rounded-full p-4 transition-colors">
                    <Play className="w-8 h-8 text-white" />
                  </button>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h1 className="text-2xl md:text-3xl font-bold text-text-primary mb-2">
                      {project.title}
                    </h1>
                    <div className="flex items-center space-x-3">
                      <Avatar size="small" />
                      <span className="text-text-secondary">by @creator{project.creatorId}</span>
                      <span className="text-text-secondary">•</span>
                      <span className="text-text-secondary">{project.category || 'Documentary'}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2 ml-4">
                    <Button variant="outline" size="sm">
                      <Heart className="w-4 h-4" />
                    </Button>
                    <Button variant="outline" size="sm">
                      <Share2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                <p className="text-text-secondary leading-relaxed">
                  {project.description}
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Project Details */}
          <Card>
            <CardHeader>
              <h2 className="text-xl font-semibold">Project Details</h2>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h3 className="font-medium text-text-primary mb-2">Creative Concept</h3>
                <p className="text-text-secondary">
                  {project.concept}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-medium text-text-primary mb-3">Project Timeline</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-text-secondary">Start Date:</span>
                      <span>{new Date(project.startDate).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-text-secondary">End Date:</span>
                      <span>{new Date(project.endDate).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-text-secondary">Duration:</span>
                      <span>{project.duration || 30} days</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-medium text-text-primary mb-3">Financial Projections</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-text-secondary">Projected Revenue:</span>
                      <span>${project.projectedRevenue?.toLocaleString() || 'TBD'}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-text-secondary">Interest Rate:</span>
                      <span>{project.loanTerms?.interestRate || 8}%</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-text-secondary">Revenue Share:</span>
                      <span>{project.loanTerms?.revenueSharePercentage || 15}%</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Risk Disclosure */}
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <div className="flex items-start space-x-2">
                  <AlertCircle className="w-5 h-5 text-yellow-600 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-yellow-900 mb-1">Investment Risk</h4>
                    <p className="text-sm text-yellow-700">
                      All investments carry risk. Past performance does not guarantee future results. 
                      Please consider your financial situation before investing.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Funding Card */}
          <Card variant="funding">
            <CardContent className="p-6">
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-2xl font-bold text-text-primary">
                    ${project.currentFunding.toLocaleString()}
                  </span>
                  <span className="text-sm text-text-secondary">
                    {Math.round(fundingProgress)}%
                  </span>
                </div>
                <ProgressBar value={project.currentFunding} max={project.fundingGoal} />
                <div className="flex justify-between items-center mt-2 text-sm text-text-secondary">
                  <span>Goal: ${project.fundingGoal.toLocaleString()}</span>
                  <span>{daysLeft} days left</span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 mb-6 text-center">
                <div>
                  <div className="text-lg font-bold text-accent">{project.backerCount || 0}</div>
                  <div className="text-xs text-text-secondary">Backers</div>
                </div>
                <div>
                  <div className="text-lg font-bold text-accent">${remainingAmount.toLocaleString()}</div>
                  <div className="text-xs text-text-secondary">Remaining</div>
                </div>
                <div>
                  <div className="text-lg font-bold text-accent">{daysLeft}</div>
                  <div className="text-xs text-text-secondary">Days Left</div>
                </div>
              </div>

              {paid ? (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-center">
                  <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
                  <h3 className="font-medium text-green-900 mb-1">Investment Successful!</h3>
                  <p className="text-sm text-green-700">
                    Your investment has been processed. You'll receive updates on project progress.
                  </p>
                </div>
              ) : (
                <Button 
                  className="w-full" 
                  size="lg"
                  onClick={() => setIsInvestModalOpen(true)}
                  disabled={project.status !== 'Funding'}
                >
                  <DollarSign className="w-4 h-4 mr-2" />
                  {project.status === 'Funding' ? 'Invest Now' : 'Funding Complete'}
                </Button>
              )}
            </CardContent>
          </Card>

          {/* Creator Info */}
          <Card>
            <CardHeader>
              <h3 className="text-lg font-semibold">Creator</h3>
            </CardHeader>
            <CardContent className="text-center">
              <Avatar size="large" className="mx-auto mb-3" />
              <h4 className="font-medium text-text-primary mb-1">@creator{project.creatorId}</h4>
              <p className="text-sm text-text-secondary mb-3">Video Creator</p>
              
              <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                <div>
                  <div className="font-medium text-text-primary">Projects</div>
                  <div className="text-text-secondary">3</div>
                </div>
                <div>
                  <div className="font-medium text-text-primary">Success Rate</div>
                  <div className="text-text-secondary">100%</div>
                </div>
              </div>
              
              <Button variant="outline" className="w-full">
                View Profile
              </Button>
            </CardContent>
          </Card>

          {/* Quick Stats */}
          <Card>
            <CardHeader>
              <h3 className="text-lg font-semibold">Quick Stats</h3>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <TrendingUp className="w-4 h-4 text-accent" />
                  <span className="text-sm text-text-secondary">Expected ROI</span>
                </div>
                <span className="font-medium">{project.loanTerms?.interestRate || 8}%</span>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Calendar className="w-4 h-4 text-accent" />
                  <span className="text-sm text-text-secondary">Investment Period</span>
                </div>
                <span className="font-medium">{project.duration || 30} days</span>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Users className="w-4 h-4 text-accent" />
                  <span className="text-sm text-text-secondary">Min. Investment</span>
                </div>
                <span className="font-medium">$100</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Investment Modal */}
      <Modal
        isOpen={isInvestModalOpen}
        onClose={() => setIsInvestModalOpen(false)}
        title="Invest in Project"
        variant="confirmation"
      >
        <div className="space-y-4">
          <div className="bg-gray-50 rounded-lg p-4">
            <h4 className="font-medium text-text-primary mb-2">{project.title}</h4>
            <div className="text-sm text-text-secondary space-y-1">
              <div>Expected Return: {project.loanTerms?.interestRate || 8}%</div>
              <div>Investment Period: {project.duration || 30} days</div>
            </div>
          </div>
          
          <Input
            label="Investment Amount ($)"
            variant="number"
            placeholder="1000"
            value={investmentAmount}
            onChange={(e) => setInvestmentAmount(e.target.value)}
            min="100"
            max={remainingAmount}
          />
          
          {investmentAmount && (
            <div className="bg-blue-50 rounded-lg p-3 text-sm">
              <div className="flex justify-between">
                <span>Investment:</span>
                <span>${parseFloat(investmentAmount || 0).toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>Expected Return:</span>
                <span>${(parseFloat(investmentAmount || 0) * (1 + (project.loanTerms?.interestRate || 8) / 100)).toLocaleString()}</span>
              </div>
            </div>
          )}
          
          <div className="flex space-x-3">
            <Button
              variant="outline"
              onClick={() => setIsInvestModalOpen(false)}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              onClick={handleInvest}
              disabled={!investmentAmount || parseFloat(investmentAmount) < 100 || isInvesting}
              loading={isInvesting}
              className="flex-1"
            >
              {isInvesting ? 'Processing...' : 'Confirm Investment'}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}