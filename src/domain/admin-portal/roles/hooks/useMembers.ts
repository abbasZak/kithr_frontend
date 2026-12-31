import { useCallback, useEffect, useState } from 'react';
import { getErrorMessage } from '../../employees/service/employeeService';
import { getMembers } from '../service/roleService';
import type { MemberPageResult } from '../types/role';

export function useMembers() {
  const [searchText, setSearchText] = useState('');
  // Everything that decides which rows to load. A new object triggers a reload.
  const [query, setQuery] = useState({ search: '', page: 1 });
  const [result, setResult] = useState<MemberPageResult | null>(null);
  const [loadError, setLoadError] = useState('');

  // Wait for a pause in typing before searching
  useEffect(() => {
    const search = searchText.trim();
    const timeoutId = window.setTimeout(() => {
      setQuery((current) => (current.search === search ? current : { search, page: 1 }));
    }, 300);

    return () => window.clearTimeout(timeoutId);
  }, [searchText]);

  useEffect(() => {
    let active = true;

    getMembers(query.search, query.page)
      .then((loaded) => {
        if (!active) return;
        setResult(loaded);
        setLoadError('');
      })
      .catch((error) => {
        if (active) setLoadError(getErrorMessage(error, 'Unable to load people. Please try again.'));
      });

    return () => {
      active = false;
    };
  }, [query]);

  return {
    searchText,
    setSearchText,
    isSearching: query.search !== '',
    result,
    loadError,
    reload: useCallback(() => setQuery((current) => ({ ...current })), []),
    showPage: (page: number) => setQuery((current) => ({ ...current, page })),
  };
}
