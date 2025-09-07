import React from 'react';
import { AlertCircle, ExternalLink, Database } from 'lucide-react';
import { isSupabaseConfigured } from '../lib/supabase';

const SupabaseSetupBanner: React.FC = () => {
  if (isSupabaseConfigured) {
    return null;
  }

  return (
    <div className="bg-amber-50 border-l-4 border-amber-400 p-4 mb-6">
      <div className="flex">
        <div className="flex-shrink-0">
          <AlertCircle className="h-5 w-5 text-amber-400" />
        </div>
        <div className="ml-3">
          <h3 className="text-sm font-medium text-amber-800">
            Supabase Database Not Connected
          </h3>
          <div className="mt-2 text-sm text-amber-700">
            <p className="mb-2">
              To enable order management and data persistence, you need to connect to Supabase:
            </p>
            <ol className="list-decimal list-inside space-y-1 mb-3">
              <li>Click the "Connect to Supabase" button in the top right corner</li>
              <li>Follow the setup instructions to create your Supabase project</li>
              <li>The environment variables will be automatically configured</li>
            </ol>
            <p className="text-xs text-amber-600">
              <Database className="h-4 w-4 inline mr-1" />
              Currently running in offline mode - orders will only be stored locally.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SupabaseSetupBanner;