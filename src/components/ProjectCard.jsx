import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent } from './ui/Card';
import { Button } from './ui/Button';
import { ProgressBar } from './ui/ProgressBar';
import { Avatar } from './ui/Avatar';
import { Calendar, DollarSign, Users, Play } from 'lucide-react';

export function ProjectCard({ project }) {
  const navigate = useNavigate();
  
  const fundingProgress = (project.currentFunding / project.fundingGoal) * 100;
  const daysLeft = Math.max(0, Math.ceil((new Date(project.endDate) - new Date()) / (1000 * 60 * 60 * 24)));
  
  return (
    <Card 
      variant="project" 
      onClick={() => navigate(`/project/${project.projectId}`)}
      className="h-full"
    >
      <CardContent className="p-0">
        {/* Project Image/Video Thumbnail */}
        <div className="relative h-48 bg-gradient-to-br from-primary to-accent rounded-t-lg">
          {project.aiDraftUrl ? (
            <img 
              src={project.aiDraftUrl} 
              alt={project.title}
              className="w-full h-full object-cover rounded-t-lg"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <Play className="w-12 h-12 text-white opacity-80" />
            </div>
          )}
          
          {/* Status Badge */}
          <div className={`absolute top-3 right-3 px-2 py-1 rounded-full text-xs font-medium ${
            project.status === 'Funding' ? 'bg-accent text-white' :
            project.status === 'InProgress' ? 'bg-yellow-500 text-white' :
            project.status === 'Completed' ? 'bg-green-500 text-white' :
            'bg-gray-500 text-white'
          }`}>
            {project.status}
          </div>
        </div>
        
        <div className="p-6">
          {/* Project Title & Creator */}
          <div className="mb-4">
            <h3 className="text-lg font-semibold text-text-primary mb-2 line-clamp-2">
              {project.title}
            </h3>
            <div className="flex items-center space-x-2">
              <Avatar size="small" />
              <span className="text-sm text-text-secondary">@creator{project.creatorId}</span>
            </div>
          </div>
          
          {/* Project Description */}
          <p className="text-sm text-text-secondary mb-4 line-clamp-3">
            {project.description}
          </p>
          
          {/* Funding Progress */}
          <div className="mb-4">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-text-primary">
                ${project.currentFunding.toLocaleString()} raised
              </span>
              <span className="text-sm text-text-secondary">
                {Math.round(fundingProgress)}%
              </span>
            </div>
            <ProgressBar value={project.currentFunding} max={project.fundingGoal} />
            <div className="flex justify-between items-center mt-1 text-xs text-text-secondary">
              <span>Goal: ${project.fundingGoal.toLocaleString()}</span>
              <span>{daysLeft} days left</span>
            </div>
          </div>
          
          {/* Project Stats */}
          <div className="grid grid-cols-3 gap-4 mb-4 text-center">
            <div>
              <div className="flex items-center justify-center text-accent mb-1">
                <DollarSign className="w-4 h-4" />
              </div>
              <div className="text-xs text-text-secondary">Return</div>
              <div className="text-sm font-medium">{project.loanTerms?.interestRate || 8}%</div>
            </div>
            <div>
              <div className="flex items-center justify-center text-accent mb-1">
                <Users className="w-4 h-4" />
              </div>
              <div className="text-xs text-text-secondary">Backers</div>
              <div className="text-sm font-medium">{project.backerCount || 0}</div>
            </div>
            <div>
              <div className="flex items-center justify-center text-accent mb-1">
                <Calendar className="w-4 h-4" />
              </div>
              <div className="text-xs text-text-secondary">Duration</div>
              <div className="text-sm font-medium">{project.duration || 30}d</div>
            </div>
          </div>
          
          {/* Action Button */}
          <Button 
            className="w-full" 
            onClick={(e) => {
              e.stopPropagation();
              navigate(`/project/${project.projectId}`);
            }}
          >
            {project.status === 'Funding' ? 'Fund Project' : 'View Details'}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}