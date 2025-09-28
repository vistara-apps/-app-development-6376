import React, { useState } from 'react';
import { Card, CardContent, CardHeader } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { ProgressBar } from '../components/ui/ProgressBar';
import { 
  TrendingUp, 
  DollarSign, 
  Calendar, 
  BarChart3,
  Download,
  Filter,
  ArrowUpRight,
  ArrowDownRight,
  CheckCircle,
  Clock,
  AlertTriangle
} from 'lucide-react';
import { mockUserInvestments, mockProjects } from '../data/mockData';

export function LenderDashboard() {
  const [timeFilter, setTimeFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  const totalInvested = mockUserInvestments.reduce((sum, inv) => sum + inv.amount, 0);
  const totalReturns = mockUserInvestments.reduce((sum, inv) => sum + (inv.currentValue - inv.amount), 0);
  const totalCurrentValue = mockUserInvestments.reduce((sum, inv) => sum + inv.currentValue, 0);
  const averageReturn = totalInvested > 0 ? ((totalCurrentValue / totalInvested - 1) * 100) : 0;

  const activeInvestments = mockUserInvestments.filter(inv => inv.status === 'Active');
  const completedInvestments = mockUserInvestments.filter(inv => inv.status === 'Repaid');

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Active':
        return <Clock className="w-4 h-4 text-yellow-500" />;
      case 'Repaid':
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'Defaulted':
        return <AlertTriangle className="w-4 h-4 text-red-500" />;
      default:
        return <Clock className="w-4 h-4 text-gray-500" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Active':
        return 'bg-yellow-100 text-yellow-800';
      case 'Repaid':
        return 'bg-green-100 text-green-800';
      case 'Defaulted':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="container py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-text-primary mb-2">Investment Dashboard</h1>
          <p className="text-text-secondary">
            Track your investments and returns across video projects
          </p>
        </div>
        
        <Button variant="outline">
          <Download className="w-4 h-4 mr-2" />
          Export Report
        </Button>
      </div>

      {/* Overview Stats */}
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
                <p className="text-sm text-text-secondary mb-1">Current Value</p>
                <p className="text-2xl font-bold text-text-primary">${totalCurrentValue.toLocaleString()}</p>
                <div className="flex items-center mt-1">
                  <ArrowUpRight className="w-4 h-4 text-green-500 mr-1" />
                  <span className="text-sm text-green-600">+{averageReturn.toFixed(1)}%</span>
                </div>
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
                <p className="text-sm text-text-secondary mb-1">Total Returns</p>
                <p className="text-2xl font-bold text-accent">${totalReturns.toLocaleString()}</p>
              </div>
              <div className="bg-green-500/10 p-3 rounded-full">
                <BarChart3 className="w-6 h-6 text-green-500" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-text-secondary mb-1">Active Investments</p>
                <p className="text-2xl font-bold text-text-primary">{activeInvestments.length}</p>
              </div>
              <div className="bg-blue-500/10 p-3 rounded-full">
                <Calendar className="w-6 h-6 text-blue-500" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card className="mb-6">
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
            <div className="flex items-center space-x-4">
              <Filter className="w-4 h-4 text-text-secondary" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-3 py-1 border border-gray-300 rounded-md text-sm"
              >
                <option value="all">All Status</option>
                <option value="Active">Active</option>
                <option value="Repaid">Repaid</option>
                <option value="Defaulted">Defaulted</option>
              </select>
              
              <select
                value={timeFilter}
                onChange={(e) => setTimeFilter(e.target.value)}
                className="px-3 py-1 border border-gray-300 rounded-md text-sm"
              >
                <option value="all">All Time</option>
                <option value="30d">Last 30 Days</option>
                <option value="90d">Last 90 Days</option>
                <option value="1y">Last Year</option>
              </select>
            </div>
            
            <span className="text-sm text-text-secondary">
              {mockUserInvestments.length} investments found
            </span>
          </div>
        </CardContent>
      </Card>

      {/* Investments Table */}
      <Card>
        <CardHeader>
          <h2 className="text-xl font-semibold">My Investments</h2>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-medium text-text-secondary">Project</th>
                  <th className="text-left py-3 px-4 font-medium text-text-secondary">Amount</th>
                  <th className="text-left py-3 px-4 font-medium text-text-secondary">Status</th>
                  <th className="text-left py-3 px-4 font-medium text-text-secondary">Return</th>
                  <th className="text-left py-3 px-4 font-medium text-text-secondary">Current Value</th>
                  <th className="text-left py-3 px-4 font-medium text-text-secondary">Date</th>
                  <th className="text-right py-3 px-4 font-medium text-text-secondary">Actions</th>
                </tr>
              </thead>
              <tbody>
                {mockUserInvestments.map((investment) => {
                  const project = mockProjects.find(p => p.projectId === investment.projectId);
                  const returnAmount = investment.currentValue - investment.amount;
                  const returnPercentage = ((investment.currentValue / investment.amount - 1) * 100);
                  
                  return (
                    <tr key={investment.loanId} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-4 px-4">
                        <div>
                          <h3 className="font-medium text-text-primary">{investment.projectTitle}</h3>
                          <p className="text-sm text-text-secondary">
                            {investment.revenueSharePercentage}% revenue share
                          </p>
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <span className="font-medium">${investment.amount.toLocaleString()}</span>
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex items-center space-x-2">
                          {getStatusIcon(investment.status)}
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(investment.status)}`}>
                            {investment.status}
                          </span>
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex items-center space-x-1">
                          {returnAmount >= 0 ? (
                            <ArrowUpRight className="w-4 h-4 text-green-500" />
                          ) : (
                            <ArrowDownRight className="w-4 h-4 text-red-500" />
                          )}
                          <span className={`font-medium ${returnAmount >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                            ${Math.abs(returnAmount).toLocaleString()} ({returnPercentage.toFixed(1)}%)
                          </span>
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <span className="font-medium">${investment.currentValue.toLocaleString()}</span>
                      </td>
                      <td className="py-4 px-4">
                        <span className="text-sm text-text-secondary">
                          {new Date(investment.originationDate).toLocaleDateString()}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-right">
                        <Button variant="outline" size="sm">
                          View Details
                        </Button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Recent Activity */}
      <Card className="mt-6">
        <CardHeader>
          <h2 className="text-xl font-semibold">Recent Activity</h2>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-start space-x-3 p-3 rounded-lg bg-green-50">
              <CheckCircle className="w-5 h-5 text-green-500 mt-0.5" />
              <div className="flex-1">
                <p className="text-sm font-medium text-green-900">
                  Investment in "Mental Health Awareness Campaign" was repaid
                </p>
                <p className="text-sm text-green-700">
                  Received $2,300 (15% return) • 2 days ago
                </p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3 p-3 rounded-lg bg-blue-50">
              <DollarSign className="w-5 h-5 text-blue-500 mt-0.5" />
              <div className="flex-1">
                <p className="text-sm font-medium text-blue-900">
                  Royalty payment received from "Sustainable Living Documentary"
                </p>
                <p className="text-sm text-blue-700">
                  Received $125 from licensing revenue • 1 week ago
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}