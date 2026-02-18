const API_BASE_URL = 'https://vehicle-number-info.snipy-owner.workers.dev/?reg=';

export interface PhoneLookupResult {
  data: unknown;
  source: 'direct' | 'backend';
}

/**
 * Attempts to fetch vehicle registration info directly from the API.
 * If CORS or network issues occur, falls back to backend proxy.
 */
export async function fetchPhoneInfo(
  registration: string,
  backendFallback?: (reg: string) => Promise<string>
): Promise<PhoneLookupResult> {
  const trimmedReg = registration.trim();
  
  if (!trimmedReg) {
    throw new Error('Vehicle registration is required');
  }

  // Try direct fetch first
  try {
    const url = `${API_BASE_URL}${encodeURIComponent(trimmedReg)}`;
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Accept': 'application/json, text/plain, */*',
      },
    });

    if (!response.ok) {
      throw new Error(`Unable to retrieve vehicle information. Please try again later.`);
    }

    const contentType = response.headers.get('content-type');
    let data: unknown;

    if (contentType && contentType.includes('application/json')) {
      try {
        data = await response.json();
        // Validate that we got actual data
        if (!data || (typeof data === 'object' && Object.keys(data).length === 0)) {
          throw new Error('Invalid response from lookup service.');
        }
      } catch (parseError) {
        throw new Error('Invalid response from lookup service.');
      }
    } else {
      const textData = await response.text();
      if (!textData || textData.trim().length === 0) {
        throw new Error('Invalid response from lookup service.');
      }
      data = textData;
    }

    return { data, source: 'direct' };
  } catch (directError) {
    // If direct fetch fails and we have a backend fallback, try it
    if (backendFallback) {
      try {
        const backendResponse = await backendFallback(trimmedReg);
        
        if (!backendResponse || backendResponse.trim().length === 0) {
          throw new Error('Invalid response from lookup service.');
        }

        // Try to parse as JSON, otherwise return as text
        let data: unknown;
        try {
          data = JSON.parse(backendResponse);
          // Validate that we got actual data
          if (!data || (typeof data === 'object' && Object.keys(data).length === 0)) {
            throw new Error('Invalid response from lookup service.');
          }
        } catch {
          data = backendResponse;
        }

        return { data, source: 'backend' };
      } catch (backendError) {
        const errorMessage = backendError instanceof Error 
          ? backendError.message 
          : 'Unable to retrieve vehicle information. Please try again later.';
        throw new Error(errorMessage);
      }
    }

    // No backend fallback available, throw a user-friendly error
    const errorMessage = directError instanceof Error 
      ? directError.message 
      : 'Unable to retrieve vehicle information. Please check your connection and try again.';
    throw new Error(errorMessage);
  }
}
