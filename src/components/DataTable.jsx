import React, { useCallback, useMemo, useState, useEffect } from 'react';
import SearchBar from './SearchBar';
import Pagination from './Pagination';
import UserModal from './UserModal';
import EmptyState from './EmptyState';
import { useDebouncedValue } from '../hooks/useDebouncedValue';
import { SORTABLE_COLUMNS, SORT_DIRECTIONS, SORT_INDICATORS, DEFAULT_PAGE_SIZE, DEBOUNCE_DELAY } from '../constants';
import { filterUsers, sortUsers, paginateData } from '../utils';

const DataTable = ({ users = [] }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortConfig, setSortConfig] = useState({ 
    key: SORTABLE_COLUMNS.NAME, 
    direction: SORT_DIRECTIONS.ASC 
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE);
  const [selectedUser, setSelectedUser] = useState(null);

  const debouncedSearchTerm = useDebouncedValue(searchTerm, DEBOUNCE_DELAY);

  const handleSort = useCallback((key) => {
    setSortConfig(prev => ({
      key,
      direction: prev.key === key && prev.direction === SORT_DIRECTIONS.ASC 
        ? SORT_DIRECTIONS.DESC 
        : SORT_DIRECTIONS.ASC
    }));
  }, []);

  const getSortIndicator = useCallback((key) => {
    if (sortConfig.key !== key) return SORT_INDICATORS.NONE;
    return sortConfig.direction === SORT_DIRECTIONS.ASC 
      ? SORT_INDICATORS.ASC 
      : SORT_INDICATORS.DESC;
  }, [sortConfig]);

  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedSearchTerm, pageSize]);

  const filteredUsers = useMemo(() => 
    filterUsers(users, debouncedSearchTerm), 
    [users, debouncedSearchTerm]
  );

  const sortedUsers = useMemo(() => 
    sortUsers(filteredUsers, sortConfig, SORTABLE_COLUMNS),
    [filteredUsers, sortConfig]
  );

  const paginatedUsers = useMemo(() => 
    paginateData(sortedUsers, currentPage, pageSize),
    [sortedUsers, currentPage, pageSize]
  );

  const totalItems = sortedUsers.length;

  const handleRowClick = useCallback((user) => {
    setSelectedUser(user);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedUser(null);
  }, []);

  const highlightMatch = useCallback((text) => {
    
    if (!searchTerm || !text) return text
    const lower = text.toLowerCase();
    const query = searchTerm.toLowerCase();
    const index = lower.indexOf(query);

    if (index === -1) return text;

    const before = text.slice(0, index);
    const match = text.slice(index, index + searchTerm.length);
    const after = text.slice(index + searchTerm.length);

    return (
      <>
        {before}
        <mark>{match}</mark>
        {after}
      </>
    );
  }, [searchTerm]);

  return (
    <div className="data-table-wrapper">
      <div className="table-header-row">
        <div>
          <h2 className="table-title">Users</h2>
          <p className="table-subtitle">
            Dynamic table with <strong>search</strong>, <strong>sorting</strong>,
            <strong> pagination</strong> &amp; <strong>details modal</strong>.
          </p>
        </div>
        <div className="table-meta">
          <span className="pill pill-soft">
            Total: <strong>{users.length}</strong>
          </span>
          <span className="pill pill-outline">
            Showing: <strong>{totalItems}</strong>
          </span>
        </div>
      </div>

      <SearchBar value={searchTerm} onChange={setSearchTerm} />

      <div className="table-responsive">
        <table className="data-table">
          <thead>
            <tr>
              <th onClick={() => handleSort(SORTABLE_COLUMNS.NAME)}>
                <span className="th-content">
                  Name <span className="sort-indicator">{getSortIndicator(SORTABLE_COLUMNS.NAME)}</span>
                </span>
              </th>
              <th>
                <span className="th-content">Username</span>
              </th>
              <th onClick={() => handleSort(SORTABLE_COLUMNS.EMAIL)}>
                <span className="th-content">
                  Email{' '}
                  <span className="sort-indicator">{getSortIndicator(SORTABLE_COLUMNS.EMAIL)}</span>
                </span>
              </th>
              <th>
                <span className="th-content">Phone</span>
              </th>
              <th onClick={() => handleSort(SORTABLE_COLUMNS.COMPANY)}>
                <span className="th-content">
                  Company{' '}
                  <span className="sort-indicator">{getSortIndicator(SORTABLE_COLUMNS.COMPANY)}</span>
                </span>
              </th>
            </tr>
          </thead>

          <tbody>
            {paginatedUsers.length === 0 ? (
              <tr>
                <td colSpan={5}>
                  <EmptyState 
                    title="No users found"
                    message={debouncedSearchTerm 
                      ? `No results for "${debouncedSearchTerm}". Try a different search term.`
                      : 'No users available to display.'
                    }
                  />
                </td>
              </tr>
            ) : (
              paginatedUsers.map((user, index) => (
                <tr
                  key={user.id}
                  onClick={() => handleRowClick(user)}
                  className="data-row"
                  tabIndex={0}
                  role="button"
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      handleRowClick(user);
                    }
                  }}
                  aria-label={`View details for ${user.name}`}
                  data-row-index={index}
                >
                  <td>{highlightMatch(user.name)}</td>
                  <td>{user.username}</td>
                  <td>{highlightMatch(user.email)}</td>
                  <td>{user.phone}</td>
                  <td>{user.company?.name}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <Pagination
        currentPage={currentPage}
        totalItems={totalItems}
        pageSize={pageSize}
        onPageChange={setCurrentPage}
        onPageSizeChange={setPageSize}
      />

      <UserModal user={selectedUser} onClose={handleCloseModal} />
    </div>
  );
}

export default DataTable;
