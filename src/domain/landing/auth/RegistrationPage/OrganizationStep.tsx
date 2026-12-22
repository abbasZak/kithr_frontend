import { useEffect, useState, type ReactNode } from 'react';
import { useOnboarding } from './hooks/useOnboarding.ts';
import { employeeRanges } from './type/RegistrationType.ts';

interface Props {
  onNext: () => void;
}

interface Country {
  name: {
    common: string;
  };
  cca2: string;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

const industries = [
  'Information Technology',
  'Financial Services',
  'Banking',
  'Healthcare',
  'Education',
  'Construction',
  'Manufacturing',
  'Retail',
  'Telecommunications',
  'Agriculture',
  'Transportation & Logistics',
  'Hospitality & Tourism',
  'Real Estate',
  'Oil & Gas',
  'Energy & Utilities',
  'Consulting',
  'Media & Entertainment',
  'Government & Public Administration',
  'Legal Services',
  'Non-Profit',
  'Other',
];

/* ── Presentation helpers (no app logic) ── */

const inputClass =
  'w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-[0.95rem] text-[#1E2A3F] ' +
  'placeholder:text-slate-400 outline-none transition ' +
  'hover:border-slate-300 focus:border-[#0F9D6B] focus:ring-4 focus:ring-[#0F9D6B]/15';

function Field({
  id,
  label,
  hint,
  children,
}: {
  id: string;
  label: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1.5 block text-sm font-semibold text-[#1E2A3F]"
      >
        {label}
      </label>
      {children}
      {hint && <p className="mt-1.5 text-xs text-slate-500">{hint}</p>}
    </div>
  );
}

function Chevron() {
  return (
    <svg
      viewBox="0 0 20 20"
      className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 8l5 5 5-5" />
    </svg>
  );
}

function OrganizationStep({ onNext }: Props) {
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

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-lg font-bold tracking-tight text-[#1E2A3F]">
          Organization details
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          This is how your company will appear in KithHR.
        </p>
      </div>

      <form
        className="space-y-5"
        onSubmit={(event) => {
          event.preventDefault();
          onNext();
        }}
      >
        {/* Organization Name */}
        <Field id="org-name" label="Organization name">
          <input
            id="org-name"
            type="text"
            value={organization.name}
            onChange={(e) => updateOrganization({ name: e.target.value })}
            required
            placeholder="e.g. Acme Technologies"
            className={inputClass}
          />
        </Field>

        {/* Organization Email */}
        <Field
          id="org-email"
          label="Organization email"
          hint="Used for billing and account notices."
        >
          <input
            id="org-email"
            type="email"
            value={organization.organizationEmail}
            onChange={(e) =>
              updateOrganization({
                organizationEmail: e.target.value,
              })
            }
            required
            placeholder="company@example.com"
            className={inputClass}
          />
        </Field>

        {/* Industry + Employee count side by side on wider screens */}
        <div className="grid gap-5 sm:grid-cols-2">
          <Field id="org-industry" label="Industry">
            <div className="relative">
              <select
                id="org-industry"
                value={organization.industry}
                onChange={(e) =>
                  updateOrganization({ industry: e.target.value })
                }
                required
                className={`${inputClass} appearance-none pr-10 ${
                  organization.industry ? '' : 'text-slate-400'
                }`}
              >
                <option value="">Select industry</option>

                {industries.map((industry) => (
                  <option
                    key={industry}
                    value={industry}
                    className="text-[#1E2A3F]"
                  >
                    {industry}
                  </option>
                ))}
              </select>
              <Chevron />
            </div>
          </Field>

          <Field id="org-employees" label="Company size">
            <div className="relative">
              <select
                id="org-employees"
                value={organization.employeeRange}
                onChange={(e) =>
                  updateOrganization({ employeeRange: e.target.value })
                }
                required
                className={`${inputClass} appearance-none pr-10 ${
                  organization.employeeRange ? '' : 'text-slate-400'
                }`}
              >
                <option value="">Select size</option>
                {employeeRanges.map((range) => (
                  <option
                    key={range.value}
                    value={range.value}
                    className="text-[#1E2A3F]"
                  >
                    {range.label}
                  </option>
                ))}
              </select>
              <Chevron />
            </div>
          </Field>
        </div>

        {/* Country */}
        <Field id="org-country" label="Country">
          <div className="relative">
            <svg
              viewBox="0 0 20 20"
              className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <circle cx="9" cy="9" r="5.5" />
              <path d="M13.5 13.5L17 17" />
            </svg>

            <input
              id="org-country"
              type="search"
              value={countrySearch}
              onChange={(e) => {
                const query = e.target.value;
                setCountrySearch(query);
                setSelectedCountryName('');
                updateOrganization({ country: '' });
                if (!query.trim()) {
                  setCountries([]);
                  setLoadingCountries(false);
                  setCountryError('');
                }
              }}
              required
              placeholder={
                organization.country
                  ? `Selected country code: ${organization.country}`
                  : 'Search for a country'
              }
              className={`${inputClass} pl-11`}
              aria-label="Search for a country"
              aria-busy={loadingCountries}
              autoComplete="off"
            />

            {countries.length > 0 && (
              <ul className="absolute z-20 mt-2 max-h-52 w-full overflow-y-auto rounded-xl border border-slate-200 bg-white py-1.5 shadow-[0_12px_32px_-8px_rgba(30,42,63,0.25)]">
                {countries.map((country) => (
                  <li key={country.cca2}>
                    <button
                      type="button"
                      onClick={() => {
                        updateOrganization({ country: country.cca2 });
                        setCountrySearch(country.name.common);
                        setSelectedCountryName(country.name.common);
                        setCountries([]);
                        setLoadingCountries(false);
                      }}
                      className="flex w-full items-center justify-between px-4 py-2.5 text-left text-sm text-[#1E2A3F] transition hover:bg-[#E7F6EF] focus-visible:bg-[#E7F6EF] focus-visible:outline-none"
                    >
                      <span>{country.name.common}</span>
                      <span className="text-xs text-slate-400">
                        {country.cca2}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {loadingCountries && countrySearch.trim() && (
            <p className="mt-2 text-sm text-slate-500">Searching countries…</p>
          )}
          {countryError && (
            <p
              className="mt-2 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700"
              role="alert"
            >
              {countryError}
            </p>
          )}
          {organization.country && (
            <p className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-[#E7F6EF] px-3 py-1 text-xs font-semibold text-[#0B6B49]">
              <svg
                viewBox="0 0 12 12"
                className="h-3 w-3"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M2.5 6.5l2.2 2.2 4.8-5" />
              </svg>
              Selected country code: {organization.country}
            </p>
          )}
        </Field>

        <button
          type="submit"
          className="group mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-[#0F9D6B] px-5 py-3.5 text-[0.95rem] font-semibold text-white shadow-[0_1px_2px_rgba(15,157,107,0.3)] transition hover:bg-[#0B8A5C] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0F9D6B]/30 active:translate-y-px"
        >
          Continue
          <svg
            viewBox="0 0 20 20"
            className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M4 10h12M11 5l5 5-5 5" />
          </svg>
        </button>
      </form>
    </div>
  );
}

export default OrganizationStep;