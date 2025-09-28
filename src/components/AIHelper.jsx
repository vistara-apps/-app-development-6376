import React, { useState } from 'react';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { Modal } from './ui/Modal';
import { Sparkles, Video, Wand2 } from 'lucide-react';

export function AIHelper({ variant = 'suggestions', onGenerate }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    
    setIsGenerating(true);
    try {
      // In a real implementation, this would call the AI API
      await new Promise(resolve => setTimeout(resolve, 3000)); // Simulate API call
      
      const mockVideo = {
        url: 'https://via.placeholder.com/640x360/0066cc/ffffff?text=AI+Generated+Video',
        title: 'AI Generated Draft',
        duration: '0:30'
      };
      
      onGenerate?.(mockVideo);
      setIsModalOpen(false);
      setPrompt('');
    } catch (error) {
      console.error('Failed to generate video:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  if (variant === 'suggestions') {
    return (
      <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-lg p-4 border border-primary/20">
        <div className="flex items-start space-x-3">
          <div className="bg-primary/10 rounded-full p-2">
            <Sparkles className="w-5 h-5 text-primary" />
          </div>
          <div className="flex-1">
            <h3 className="font-medium text-text-primary mb-1">AI Video Assistant</h3>
            <p className="text-sm text-text-secondary mb-3">
              Generate a video draft from your concept to help visualize your project and attract funding.
            </p>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => setIsModalOpen(true)}
              className="border-primary text-primary hover:bg-primary hover:text-white"
            >
              <Wand2 className="w-4 h-4 mr-2" />
              Generate AI Draft
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Generate AI Video Draft"
        variant="details"
      >
        <div className="space-y-4">
          <div>
            <p className="text-sm text-text-secondary mb-4">
              Describe your video concept and our AI will generate a draft to help you visualize your project.
            </p>
            
            <Input
              label="Video Concept"
              variant="textarea"
              placeholder="Describe your video idea... e.g., 'A 30-second product demo showing a mobile app interface with smooth transitions and upbeat background music'"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              className="mb-4"
            />
            
            <div className="bg-gray-50 rounded-lg p-4 mb-4">
              <h4 className="font-medium text-text-primary mb-2">Tips for better results:</h4>
              <ul className="text-sm text-text-secondary space-y-1">
                <li>• Be specific about the style and tone</li>
                <li>• Mention duration and pacing</li>
                <li>• Include key visual elements</li>
                <li>• Specify target audience</li>
              </ul>
            </div>
          </div>
          
          <div className="flex space-x-3">
            <Button
              variant="outline"
              onClick={() => setIsModalOpen(false)}
              disabled={isGenerating}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              onClick={handleGenerate}
              disabled={!prompt.trim() || isGenerating}
              loading={isGenerating}
              className="flex-1"
            >
              <Video className="w-4 h-4 mr-2" />
              {isGenerating ? 'Generating...' : 'Generate Draft'}
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
}