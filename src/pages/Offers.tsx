import React from 'react';
import { Button } from '../components/ui/button';
import { checkHealth } from '../lib/api';

const Offers: React.FC = () => {
  const handleHealthCheck = async () => {
    try {
      const result = await checkHealth();
      console.log('Health check result:', result);
      alert(`Health check successful: ${JSON.stringify(result)}`);
    } catch (error) {
      console.error('Health check failed:', error);
      alert('Health check failed. Check console for details.');
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Offers</h1>
          <p className="text-gray-600 mb-6">
            Browse and manage available offers in the system.
          </p>
          
          <div className="flex gap-4 mb-6">
            <Button onClick={handleHealthCheck} variant="outline">
              Test Backend Health
            </Button>
            <Button>
              Create New Offer
            </Button>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <svg className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No offers yet</h3>
            <p className="text-gray-500 mb-4">
              Get started by creating your first offer or wait for offers to be added to the system.
            </p>
            <Button>
              Create Offer
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Offers;
