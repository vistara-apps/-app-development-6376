import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardHeader } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { ProjectCard } from '../components/ProjectCard';
import { 
  TrendingUp, 
  DollarSign, 
  Play, 
  Users, 
  Plus,
  ArrowRight,
  Star,
  Award
} from 'lucide-react';
import { mockProjects, mockUserInvestments } from '../data/mockData';

export function Dashboard() {
  const featuredProjects = mockProjects.slice(0, 3);
  const totalInvested = mockUserInvestments.reduce((sum, inv) => sum + inv.amount, 0);
  const totalReturns = mockUserInvestments.reduce((sum, inv) => sum + (inv.currentValue - inv.amount), 0);
  const activeInvestments = mockUserInvestments.filter(inv => inv.status === 'Active').length;

  return (
    <div className="container py-8">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-primary to-accent rounded-xl text-white p-8 mb-8 relative overflow-hidden">
        <div className="relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Fund & Create Together
          </h1>
          <p className="text-xl md:text-2xl opacity-90 mb-6 max-w-2xl">
            Your collaborative video lending platform where creators get funding and investors earn returns
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button 
              size="lg" 
              className="bg-white text-primary hover:bg-gray-100"
              asChild
            >
              <Link to="/marketplace">
                <Play className="w-5 h-5 mr-2" />
                Explore Projects
              </Link>
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-white text-white hover:bg-white hover:text-primary"
              asChild
            >
              <Link to="/create">
                <Plus className="w-5 h-5 mr-2" />
                Create Project
              </Link>
            </Button>
          </div>
        </div>
        
        {/* Background decoration */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full -translate-y-32 translate-x-32" />
        <div className="absolute bottom-0 right-0 w-32 h-32 bg-white opacity-5 rounded-full translate-y-16 translate-x-16" />
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-text-secondary mb-1">Total Invested</p>
                <p className="text-2xl font-bold text-text-primary">${totalInvested.toLocaleString()}</p>
              </div>
              <div className="bg-primary/10 p-3 rounded-full">
                <DollarSign className="w-6 h-6 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-text-secondary mb-1">Total Returns</p>
                <p className="text-2xl font-bold text-accent">${totalReturns.toLocaleString()}</p>
              </div>
              <div className="bg-accent/10 p-3 rounded-full">
                <TrendingUp className="w-6 h-6 text-accent" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-text-secondary mb-1">Active Investments</p>
                <p className="text-2xl font-bold text-text-primary">{activeInvestments}</p>
              </div>
              <div className="bg-yellow-500/10 p-3 rounded-full">
                <Star className="w-6 h-6 text-yellow-500" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-text-secondary mb-1">Projects Funded</p>
                <p className="text-2xl font-bold text-text-primary">{mockUserInvestments.length}</p>
              </div>
              <div className="bg-purple-500/10 p-3 rounded-full">
                <Award className="w-6 h-6 text-purple-500" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Featured Projects */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-text-primary">Featured Projects</h2>
          <Button variant="outline" asChild>
            <Link to="/marketplace">
              View All
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </Button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProjects.map(project => (
            <ProjectCard key={project.projectId} project={project} />
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <h3 className="text-lg font-semibold text-text-primary">For Creators</h3>
          </CardHeader>
          <CardContent>
            <p className="text-text-secondary mb-4">
              Turn your video ideas into reality with community funding and AI-powered creation tools.
            </p>
            <Button className="w-full" asChild>
              <Link to="/create">
                <Plus className="w-4 h-4 mr-2" />
                Start Your Project
              </Link>
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <h3 className="text-lg font-semibold text-text-primary">For Investors</h3>
          </CardHeader>
          <CardContent>
            <p className="text-text-secondary mb-4">
              Discover promising video projects and earn returns while supporting creative talent.
            </p>
            <Button className="w-full" asChild>
              <Link to="/lender">
                <TrendingUp className="w-4 h-4 mr-2" />
                View Investments
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}