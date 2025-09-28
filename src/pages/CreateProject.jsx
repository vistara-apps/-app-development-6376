import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { AIHelper } from '../components/AIHelper';
import { 
  Save, 
  Eye, 
  DollarSign, 
  Calendar, 
  Target,
  Video,
  Users,
  TrendingUp
} from 'lucide-react';

export function CreateProject() {
  const navigate = useNavigate();
  const [projectData, setProjectData] = useState({
    title: '',
    description: '',
    concept: '',
    fundingGoal: '',
    projectedRevenue: '',
    interestRate: '',
    revenueSharePercentage: '',
    duration: '',
    category: '',
  });
  const [aiDraft, setAiDraft] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (field, value) => {
    setProjectData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleAIGenerate = (generatedVideo) => {
    setAiDraft(generatedVideo);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      // In a real app, this would submit to your API
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Navigate to the project details or marketplace
      navigate('/marketplace');
    } catch (error) {
      console.error('Failed to create project:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSaveDraft = () => {
    // Save to localStorage or API
    localStorage.setItem('projectDraft', JSON.stringify(projectData));
    // Show notification
  };

  return (
    <div className="container py-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-text-primary mb-2">Create Your Project</h1>
          <p className="text-text-secondary">
            Tell us about your video project and get the funding you need to bring it to life
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Project Basics */}
          <Card>
            <CardHeader>
              <h2 className="text-xl font-semibold flex items-center">
                <Video className="w-5 h-5 mr-2" />
                Project Details
              </h2>
            </CardHeader>
            <CardContent className="space-y-4">
              <Input
                label="Project Title"
                placeholder="Enter a compelling title for your project"
                value={projectData.title}
                onChange={(e) => handleInputChange('title', e.target.value)}
                required
              />
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-1">
                    Category
                  </label>
                  <select
                    value={projectData.category}
                    onChange={(e) => handleInputChange('category', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    required
                  >
                    <option value="">Select category</option>
                    <option value="documentary">Documentary</option>
                    <option value="educational">Educational</option>
                    <option value="entertainment">Entertainment</option>
                    <option value="marketing">Marketing</option>
                    <option value="music">Music Video</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                
                <Input
                  label="Duration (days)"
                  variant="number"
                  placeholder="30"
                  value={projectData.duration}
                  onChange={(e) => handleInputChange('duration', e.target.value)}
                  required
                />
              </div>

              <Input
                label="Project Description"
                variant="textarea"
                placeholder="Describe your project in detail. What's the concept? Who's your target audience? What makes it unique?"
                value={projectData.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                required
              />

              <Input
                label="Creative Concept"
                variant="textarea"
                placeholder="Describe the visual style, tone, and creative approach for your video"
                value={projectData.concept}
                onChange={(e) => handleInputChange('concept', e.target.value)}
                required
              />
            </CardContent>
          </Card>

          {/* AI Video Generation */}
          <Card>
            <CardHeader>
              <h2 className="text-xl font-semibold">AI Video Assistant</h2>
            </CardHeader>
            <CardContent>
              <AIHelper variant="suggestions" onGenerate={handleAIGenerate} />
              
              {aiDraft && (
                <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                  <h3 className="font-medium text-text-primary mb-2">Generated Draft</h3>
                  <div className="flex items-center space-x-4">
                    <img 
                      src={aiDraft.url} 
                      alt={aiDraft.title}
                      className="w-32 h-18 object-cover rounded"
                    />
                    <div>
                      <p className="font-medium">{aiDraft.title}</p>
                      <p className="text-sm text-text-secondary">Duration: {aiDraft.duration}</p>
                      <Button variant="outline" size="sm" className="mt-2">
                        <Eye className="w-4 h-4 mr-2" />
                        Preview
                      </Button>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Funding Details */}
          <Card>
            <CardHeader>
              <h2 className="text-xl font-semibold flex items-center">
                <DollarSign className="w-5 h-5 mr-2" />
                Funding & Returns
              </h2>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="Funding Goal ($)"
                  variant="number"
                  placeholder="25000"
                  value={projectData.fundingGoal}
                  onChange={(e) => handleInputChange('fundingGoal', e.target.value)}
                  required
                />
                
                <Input
                  label="Projected Revenue ($)"
                  variant="number"
                  placeholder="75000"
                  value={projectData.projectedRevenue}
                  onChange={(e) => handleInputChange('projectedRevenue', e.target.value)}
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="Interest Rate (%)"
                  variant="number"
                  placeholder="8"
                  value={projectData.interestRate}
                  onChange={(e) => handleInputChange('interestRate', e.target.value)}
                />
                
                <Input
                  label="Revenue Share (%)"
                  variant="number"
                  placeholder="15"
                  value={projectData.revenueSharePercentage}
                  onChange={(e) => handleInputChange('revenueSharePercentage', e.target.value)}
                />
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h3 className="font-medium text-blue-900 mb-2">Return Structure</h3>
                <p className="text-sm text-blue-700">
                  You can offer either a fixed interest rate or revenue sharing (or both). 
                  Interest rates are typically 8-15%, while revenue sharing is usually 10-25% of net revenue.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-end">
            <Button 
              type="button" 
              variant="outline"
              onClick={handleSaveDraft}
              className="sm:w-auto w-full"
            >
              <Save className="w-4 h-4 mr-2" />
              Save Draft
            </Button>
            
            <Button 
              type="button" 
              variant="secondary"
              className="sm:w-auto w-full"
            >
              <Eye className="w-4 h-4 mr-2" />
              Preview
            </Button>
            
            <Button 
              type="submit"
              loading={isSubmitting}
              className="sm:w-auto w-full"
            >
              <Target className="w-4 h-4 mr-2" />
              {isSubmitting ? 'Publishing...' : 'Publish Project'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}