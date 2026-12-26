import { useEffect, useState } from 'react';
import { useOnboarding } from './useOnboarding.ts';

interface Country {
  name: {
    common: string;
  };
  cca2: string;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

export function useOrganizationStep() {
  const { organization, updateOrganization } = useOnboarding();

  const [countries, setCountries] = useState<Country[]>([]);
  const [countrySearch, setCountrySearch] = useState('');
  const [selectedCountryName, setSelectedCountryName] = useState('');
  const [loadingCountries, setLoadingCountries] = useState(false);
  const [countryError, setCountryError] = useState('');

  useEffect(() => {
    const query = countrySearch.trim();
    if (!query || query === selectedCountryName) return;

    const controller = new AbortController();
    const timeout = window.setTimeout(async () => {
      setLoadingCountries(true);
      setCountryError('');

      try {
        const apiKey = import.meta.env.VITE_RESTCOUNTRIES_API_KEY;
        if (!apiKey) {
          throw new Error('Missing VITE_RESTCOUNTRIES_API_KEY in .env');
        }

        const response = await fetch(
          `https://api.restcountries.com/countries/v5?q=${encodeURIComponent(query)}`,
          {
            headers: { Authorization: `Bearer ${apiKey}` },
            signal: controller.signal,
          }
        );

        if (!response.ok) {
          throw new Error(`Country search failed (${response.status})`);
        }

        const payload: unknown = await response.json();
        if (
          !isRecord(payload) ||
          !isRecord(payload.data) ||
          !Array.isArray(payload.data.objects)
        ) {
          throw new Error('Country API returned an unexpected response');
        }

        const data: Country[] = payload.data.objects.map((item): Country => {
          if (
            !isRecord(item) ||
            !isRecord(item.names) ||
            typeof item.names.common !== 'string' ||
            !isRecord(item.codes) ||
            typeof item.codes.alpha_2 !== 'string'
          ) {
            throw new Error('Country API returned an invalid country result');
          }

          return {
            name: { common: item.names.common },
            cca2: item.codes.alpha_2,
          };
        });

        setCountries(
          data.sort((a, b) => a.name.common.localeCompare(b.name.common))
        );
      } catch (error) {
        if (controller.signal.aborted) return;
        console.error('Error fetching countries:', error);
        setCountries([]);
        setCountryError(
          error instanceof Error ? error.message : 'Unable to load countries'
        );
      } finally {
        if (!controller.signal.aborted) {
          setLoadingCountries(false);
        }
      }
    }, 300);

    return () => {
      window.clearTimeout(timeout);
      controller.abort();
    };
  }, [countrySearch, selectedCountryName]);

  const handleCountrySearch = (query: string) => {
    setCountrySearch(query);
    setSelectedCountryName('');
    updateOrganization({ country: '' });
    if (!query.trim()) {
      setCountries([]);
      setLoadingCountries(false);
      setCountryError('');
    }
  };

  const selectCountry = (country: Country) => {
    updateOrganization({ country: country.cca2 });
    setCountrySearch(country.name.common);
    setSelectedCountryName(country.name.common);
    setCountries([]);
    setLoadingCountries(false);
  };

  return {
    organization,
    updateOrganization,
    countries,
    countrySearch,
    loadingCountries,
    countryError,
    handleCountrySearch,
    selectCountry,
  };
}
