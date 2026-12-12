export function filterAndSortItems(items, { search = '', searchKeys = [], filters = {}, sortBy, sortDir = 'desc' }) {
  const query = search.trim().toLowerCase()

  const filtered = items.filter((item) => {
    if (query) {
      const matchesSearch = searchKeys.some((key) => {
        const val = item[key]
        return val !== undefined && val !== null && String(val).toLowerCase().includes(query)
      })
      if (!matchesSearch) return false
    }

    for (const [filterKey, filterVal] of Object.entries(filters)) {
      if (filterVal === 'all' || filterVal === '' || filterVal === null || filterVal === undefined) {
        continue
      }
      if (typeof filterVal === 'function') {
        if (!filterVal(item)) return false
      } else if (item[filterKey] !== filterVal) {
        return false
      }
    }

    return true
  })

  if (!sortBy) return filtered

  return [...filtered].sort((a, b) => {
    const valA = a[sortBy]
    const valB = b[sortBy]

    if (typeof valA === 'number' && typeof valB === 'number') {
      return sortDir === 'asc' ? valA - valB : valB - valA
    }

    const strA = String(valA ?? '').toLowerCase()
    const strB = String(valB ?? '').toLowerCase()
    if (strA < strB) return sortDir === 'asc' ? -1 : 1
    if (strA > strB) return sortDir === 'asc' ? 1 : -1
    return 0
  })
}
