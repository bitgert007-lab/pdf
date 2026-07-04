import { useState } from 'react';
import { useAuth } from './AuthContext';

export const useUsageTracking = () => {
  const { profile } = useAuth();
  const [loading, setLoading] = useState(false);

  const checkAndRecordUsage = async (): Promise<boolean> => {
    if (!profile) {
      alert('Please sign in to use this tool.');
      return false;
    }
    return true; // Completely free
  };

  return { checkAndRecordUsage, loading };
};
