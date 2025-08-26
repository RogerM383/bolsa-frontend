import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Button } from '../components/ui/button';

const OfferDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <Link 
            to="/offers" 
            className="inline-flex items-center text-sm text-gray-500 hover:text-gray-700 mb-4"
          >
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Offers
          </Link>
          
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Offer Details</h1>
          <p className="text-gray-600">Viewing offer with ID: {id}</p>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <svg className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">Offer not found</h3>
            <p className="text-gray-500 mb-4">
              This offer doesn't exist yet or has been removed from the system.
            </p>
            <div className="flex gap-4 justify-center">
              <Link to="/offers">
                <Button variant="outline">
                  Back to Offers
                </Button>
              </Link>
              <Button>
                Create New Offer
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OfferDetail;
