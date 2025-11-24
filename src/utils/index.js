export const getValueByPath = (obj, path) => {
  if (!obj || typeof obj !== 'object' || typeof path !== 'string' || path.trim() === '') {
    return undefined;
  }
  
  try {
    return path.split('.').reduce((acc, part) => acc?.[part], obj);
  } catch {
    return undefined;
  }
};

export const filterUsers = (users, query) => {
  if (!Array.isArray(users)) {
    throw new Error('filterUsers: users parameter must be an array');
  }
  if (!query || typeof query !== 'string') return users;
  
  const searchTerm = query.trim().toLowerCase();
  if (searchTerm === '') return users;
  
  return users.filter(user => {
    if (!user || typeof user !== 'object') return false;
    const nameMatch = user.name?.toLowerCase().includes(searchTerm);
    const emailMatch = user.email?.toLowerCase().includes(searchTerm);
    const companyMatch = user.company?.name?.toLowerCase().includes(searchTerm);
    return nameMatch || emailMatch || companyMatch;
  });
};

const createSortComparator = (path, multiplier) => {
  return (a, b) => {
    const aVal = getValueByPath(a, path);
    const bVal = getValueByPath(b, path);

    if (aVal == null && bVal == null) return 0;
    if (aVal == null) return multiplier;
    if (bVal == null) return -multiplier;

    return String(aVal).localeCompare(String(bVal), undefined, { 
      numeric: true, 
      sensitivity: 'base' 
    }) * multiplier;
  };
};

export const sortUsers = (users, sortConfig, sortableColumns) => {
  if (!Array.isArray(users)) {
    throw new Error('sortUsers: users parameter must be an array');
  }
  if (!sortConfig || typeof sortConfig !== 'object' || !sortConfig.key || !sortConfig.direction) {
    return users;
  }
  if (!sortableColumns || typeof sortableColumns !== 'object') {
    throw new Error('sortUsers: sortableColumns parameter must be an object');
  }
  
  const { key, direction } = sortConfig;
  const path = sortableColumns[key.toUpperCase()] || key;
  const multiplier = direction === 'asc' ? 1 : -1;

  return [...users].sort(createSortComparator(path, multiplier));
};

export const paginateData = (data, currentPage, pageSize) => {
  if (!Array.isArray(data)) {
    throw new Error('paginateData: data parameter must be an array');
  }
  if (typeof currentPage !== 'number' || typeof pageSize !== 'number') {
    throw new Error('paginateData: currentPage and pageSize must be numbers');
  }
  if (currentPage < 1 || pageSize < 1) return [];
  
  const startIndex = (currentPage - 1) * pageSize;
  return data.slice(startIndex, startIndex + pageSize);
};