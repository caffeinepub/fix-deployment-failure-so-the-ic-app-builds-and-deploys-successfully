import { useMutation } from '@tanstack/react-query';
import { fetchPhoneInfo, type PhoneLookupResult } from '../api/phoneLookup';
import { useActor } from './useActor';

export function usePhoneLookup() {
  const { actor } = useActor();

  return useMutation<PhoneLookupResult, Error, string>({
    mutationFn: async (registration: string) => {
      // Pass backend fallback function if actor is available
      const backendFallback = actor
        ? (reg: string) => actor.fetchVehicleInfo(reg)
        : undefined;

      return fetchPhoneInfo(registration, backendFallback);
    },
  });
}
