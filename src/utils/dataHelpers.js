import { useMemo } from 'react';

const APPROVED_STATUSES = new Set(['approved', 'active', 'closed']);
const REJECTED_STATUSES = new Set(['rejected', 'denied']);
const PENDING_STATUSES = new Set(['pending']);

const normalizeString = (value) => String(value ?? '').trim().toLowerCase();
const safeArray = (data) => (Array.isArray(data) ? data : []);

function getCityOrTenant(item) {
  return String(item.city || item.tenant || 'Unknown').trim();
}

export function formatCurrency(value) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value);
}

export function parseThemeFromSystem() {
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  return prefersDark ? 'dark' : 'light';
}

export function sortByCollection(data) {
  return [...safeArray(data)].sort((a, b) => b.collection_inr - a.collection_inr);
}

export function getTotalProperties(data) {
  return safeArray(data).length;
}

export function getApprovedProperties(data) {
  return safeArray(data).reduce((count, item) => {
    return APPROVED_STATUSES.has(normalizeString(item.status)) ? count + 1 : count;
  }, 0);
}

export function getRejectedProperties(data) {
  return safeArray(data).reduce((count, item) => {
    return REJECTED_STATUSES.has(normalizeString(item.status)) ? count + 1 : count;
  }, 0);
}

export function getTotalCollection(data) {
  return safeArray(data).reduce((sum, item) => sum + Number(item.collection_inr || 0), 0);
}

export function getTopCollectorCity(data) {
  const cityTotals = safeArray(data).reduce((acc, item) => {
    const city = getCityOrTenant(item);
    acc[city] = (acc[city] || 0) + Number(item.collection_inr || 0);
    return acc;
  }, {});

  const sorted = Object.entries(cityTotals)
    .map(([city, total]) => ({ city, total }))
    .sort((a, b) => b.total - a.total);

  return sorted[0] || { city: 'None', total: 0 };
}

export function getMostRejectedCity(data) {
  const rejectedByCity = safeArray(data).reduce((acc, item) => {
    const status = normalizeString(item.status);
    if (!REJECTED_STATUSES.has(status)) return acc;

    const city = getCityOrTenant(item);
    acc[city] = (acc[city] || 0) + 1;
    return acc;
  }, {});

  const sorted = Object.entries(rejectedByCity)
    .map(([city, count]) => ({ city, count }))
    .sort((a, b) => b.count - a.count);

  return sorted[0] || { city: 'None', count: 0 };
}

export function getRejectedPropertiesPerCity(data) {
  const rejectedByCity = safeArray(data).reduce((acc, item) => {
    const status = normalizeString(item.status);
    if (!REJECTED_STATUSES.has(status)) return acc;

    const city = getCityOrTenant(item);
    acc[city] = (acc[city] || 0) + 1;
    return acc;
  }, {});

  return Object.entries(rejectedByCity)
    .map(([city, count]) => ({ city, count }))
    .sort((a, b) => b.count - a.count);
}

export function getTopPendingCity(data) {
  const pendingByCity = safeArray(data).reduce((acc, item) => {
    const status = normalizeString(item.status);
    if (!PENDING_STATUSES.has(status)) return acc;

    const city = getCityOrTenant(item);
    acc[city] = (acc[city] || 0) + 1;
    return acc;
  }, {});

  const sorted = Object.entries(pendingByCity)
    .map(([city, count]) => ({ city, count }))
    .sort((a, b) => b.count - a.count);

  return sorted[0] || { city: 'None', count: 0 };
}

export function getPropertyTypeDistribution(data) {
  const typeCounts = safeArray(data).reduce((acc, item) => {
    const type = String(item.property_type || 'Unspecified').trim();
    acc[type] = (acc[type] || 0) + 1;
    return acc;
  }, {});

  return Object.entries(typeCounts)
    .map(([type, value]) => ({ type, value }))
    .sort((a, b) => b.value - a.value);
}

export function getMonthlyRegistrationTrend(data) {
  const registrationCounts = safeArray(data).reduce((acc, item) => {
    const date = new Date(item.registration_date);
    if (Number.isNaN(date.getTime())) return acc;

    const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
    acc[monthKey] = (acc[monthKey] || 0) + 1;
    return acc;
  }, {});

  return Object.entries(registrationCounts)
    .map(([key, registrations]) => {
      const [year, month] = key.split('-');
      const date = new Date(Number(year), Number(month) - 1, 1);
      return {
        month: date.toLocaleString('default', { month: 'short', year: 'numeric' }),
        registrations,
        sortKey: date.getTime(),
      };
    })
    .sort((a, b) => a.sortKey - b.sortKey);
}

export function getWardHeatmapData(data) {
  const counts = safeArray(data).reduce((acc, item) => {
    const ward = String(item.ward || 'Unknown').trim();
    if (!ward) return acc;
    acc[ward] = (acc[ward] || 0) + 1;
    return acc;
  }, {});

  return Object.entries(counts)
    .map(([ward, count]) => ({ ward, count }))
    .sort((a, b) => b.count - a.count);
}

export function getAverageTaxPerCity(data) {
  const stats = safeArray(data).reduce((acc, item) => {
    const city = getCityOrTenant(item);
    if (!city) return acc;
    acc[city] = acc[city] || { total: 0, count: 0 };
    acc[city].total += Number(item.annual_tax_inr || 0);
    acc[city].count += 1;
    return acc;
  }, {});

  return Object.entries(stats)
    .map(([city, { total, count }]) => ({ city, averageTax: count ? total / count : 0 }))
    .sort((a, b) => b.averageTax - a.averageTax);
}

export function getTopLargestProperties(data) {
  return safeArray(data)
    .map((item) => ({
      label: `${String(item.property_id || 'Unknown')} (${getCityOrTenant(item)})`,
      area: Number(item.area_sqft || 0),
    }))
    .sort((a, b) => b.area - a.area)
    .slice(0, 5);
}

export function getPropertyCountByStatusAndLocation(data, status, location) {
  const normalizedStatus = normalizeString(status);
  const normalizedLocation = normalizeString(location);

  return safeArray(data).filter(
    (item) =>
      normalizeString(item.status) === normalizedStatus &&
      normalizeString(getCityOrTenant(item)) === normalizedLocation
  ).length;
}

export function getPropertyCountByLocation(data, location) {
  const normalizedLocation = normalizeString(location);
  return safeArray(data).filter(
    (item) => normalizeString(getCityOrTenant(item)) === normalizedLocation
  ).length;
}

export function getTotalCollectionByLocation(data, location) {
  const normalizedLocation = normalizeString(location);
  return safeArray(data).reduce((sum, item) => {
    if (normalizeString(getCityOrTenant(item)) !== normalizedLocation) return sum;
    return sum + Number(item.collection_inr || 0);
  }, 0);
}

function titleCase(value) {
  return String(value)
    .trim()
    .toLowerCase()
    .replace(/\b([a-z])/g, (match) => match.toUpperCase());
}

export function answerDashboardQuestion(question, data) {
  const normalizedQuestion = normalizeString(question || '');

  const statusPatterns = [
    /how many properties are (approved|rejected|pending|active|closed) (?:in|for) ([a-z ]+)$/,
    /how many (approved|rejected|pending|active|closed) properties are (?:in|for) ([a-z ]+)$/,
  ];

  for (const pattern of statusPatterns) {
    const match = normalizedQuestion.match(pattern);
    if (match) {
      const [, status, location] = match;
      const count = getPropertyCountByStatusAndLocation(data, status, location);
      const locationLabel = titleCase(location);
      const propertyLabel = count === 1 ? 'property' : 'properties';
      const verb = count === 1 ? 'is' : 'are';
      return `${count} ${propertyLabel} ${verb} ${status} in ${locationLabel}.`;
    }
  }

  const comparePattern = /compare (?:total )?(?:registrations|properties) between ([a-z ]+) and ([a-z ]+)$/;
  const compareMatch = normalizedQuestion.match(comparePattern);

  if (compareMatch) {
    const [, rawCityA, rawCityB] = compareMatch;
    const cityA = titleCase(rawCityA);
    const cityB = titleCase(rawCityB);
    const countA = getPropertyCountByLocation(data, cityA);
    const countB = getPropertyCountByLocation(data, cityB);

    return `${cityA} has ${countA} total registrations and ${cityB} has ${countB} total registrations.`;
  }

  const compareCollectionPattern = /compare total collections between ([a-z ]+) and ([a-z ]+)$/;
  const compareCollectionMatch = normalizedQuestion.match(compareCollectionPattern);

  if (compareCollectionMatch) {
    const [, rawCityA, rawCityB] = compareCollectionMatch;
    const cityA = titleCase(rawCityA);
    const cityB = titleCase(rawCityB);
    const totalA = getTotalCollectionByLocation(data, cityA);
    const totalB = getTotalCollectionByLocation(data, cityB);

    return `${cityA} has collected ${formatCurrency(totalA)} and ${cityB} has collected ${formatCurrency(totalB)}.`;
  }

  return null;
}

export function filterByTenant(data, tenant) {
  const normalizedTenant = normalizeString(tenant);
  if (!tenant || normalizedTenant === 'all') {
    return safeArray(data);
  }

  return safeArray(data).filter((item) => normalizeString(item.tenant) === normalizedTenant);
}

export function getCollectionPerCity(data) {
  return safeArray(data).reduce((acc, item) => {
    const city = normalizeString(item.city || item.tenant || item.ward || 'unknown');

    acc[city] = (acc[city] || 0) + Number(item.collection_inr || 0);
    return acc;
  }, {});
}

export function getStatusCountsPerCity(data) {
  return safeArray(data).reduce((acc, item) => {
    const city = normalizeString(item.city || item.tenant || item.ward || 'unknown');
    const status = normalizeString(item.status || 'unknown');

    acc[city] = acc[city] || {};
    acc[city][status] = (acc[city][status] || 0) + 1;
    return acc;
  }, {});
}

export function getPendingCount(data) {
  return safeArray(data).reduce((count, item) => {
    return PENDING_STATUSES.has(normalizeString(item.status)) ? count + 1 : count;
  }, 0);
}

export function getApprovalPercentage(data, city) {
  const items = safeArray(data).filter((item) => {
    if (!city || normalizeString(city) === 'all cities') {
      return true;
    }
    return normalizeString(item.city || item.tenant || item.ward) === normalizeString(city);
  });

  const total = items.length;
  if (!total) return 0;

  const approved = items.reduce((count, item) => {
    return APPROVED_STATUSES.has(normalizeString(item.status)) ? count + 1 : count;
  }, 0);

  return Number(((approved / total) * 100).toFixed(1));
}

export function generateAIContext(data) {
  const items = safeArray(data);
  if (!items.length) return 'No property data available to summarize.';

  const summary = items.reduce(
    (acc, item) => {
      const city = getCityOrTenant(item);
      const ward = String(item.ward || 'Unknown').trim();
      const type = String(item.property_type || 'Other').trim();
      const status = normalizeString(item.status);
      const collection = Number(item.collection_inr || 0);

      acc.totalCollection += collection;
      acc.cityTotals[city] = acc.cityTotals[city] || { collection: 0, approved: 0, rejected: 0, pending: 0, count: 0 };
      acc.cityTotals[city].collection += collection;
      acc.cityTotals[city].count += 1;

      if (APPROVED_STATUSES.has(status)) acc.cityTotals[city].approved += 1;
      else if (REJECTED_STATUSES.has(status)) acc.cityTotals[city].rejected += 1;
      else acc.cityTotals[city].pending += 1;

      acc.typeCounts[type] = (acc.typeCounts[type] || 0) + 1;
      acc.wardCounts[ward] = (acc.wardCounts[ward] || 0) + 1;
      if (PENDING_STATUSES.has(status)) acc.cityPending[city] = (acc.cityPending[city] || 0) + 1;
      if (APPROVED_STATUSES.has(status)) acc.totalApproved += 1;
      return acc;
    },
    {
      totalCollection: 0,
      totalApproved: 0,
      cityTotals: {},
      cityPending: {},
      typeCounts: {},
      wardCounts: {},
    }
  );

  const totalProperties = items.length;
  const approvalPercent = totalProperties ? Number(((summary.totalApproved / totalProperties) * 100).toFixed(1)) : 0;

  const citySummary = Object.entries(summary.cityTotals)
    .map(([city, stats]) => {
      const approvedRate = stats.count ? Math.round((stats.approved / stats.count) * 100) : 0;
      return `${city}: ${formatCurrency(stats.collection)} across ${stats.count} properties, ${approvedRate}% approved, ${stats.pending} pending`;
    })
    .join('; ');

  const topCollectionCity = Object.entries(summary.cityTotals).reduce(
    (best, [city, stats]) => (stats.collection > best.value ? { city, value: stats.collection } : best),
    { city: '', value: 0 }
  );

  const mostPendingCity = Object.entries(summary.cityPending).reduce(
    (best, [city, pending]) => (pending > best.count ? { city, count: pending } : best),
    { city: '', count: 0 }
  );

  const topPropertyTypes = Object.entries(summary.typeCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([type, count]) => `${type} (${count})`)
    .join(', ');

  const wardDistribution = Object.entries(summary.wardCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([ward, count]) => `${ward}: ${count}`)
    .join(', ');

  return `Total registrations: ${totalProperties}. Total collections: ${formatCurrency(summary.totalCollection)}. Approval rate: ${approvalPercent}%. Top city by collection: ${topCollectionCity.city} (${formatCurrency(topCollectionCity.value)}). Most pending city: ${mostPendingCity.city} (${mostPendingCity.count} pending). City summary: ${citySummary}. Top property types: ${topPropertyTypes}. Ward distribution: ${wardDistribution}.`;
}

export function compareCities(data, city1, city2) {
  const buildSummary = (city) => {
    const cityItems = safeArray(data).filter((item) => {
      if (!city || normalizeString(city) === 'all cities') {
        return true;
      }
      return normalizeString(item.city || item.tenant || item.ward) === normalizeString(city);
    });

    return {
      totalProperties: cityItems.length,
      approvedProperties: getApprovedProperties(cityItems),
      rejectedProperties: getRejectedProperties(cityItems),
      pendingCount: getPendingCount(cityItems),
      totalCollection: getTotalCollection(cityItems),
      approvalPercentage: getApprovalPercentage(cityItems, city),
      statusCounts: cityItems.reduce((statusAcc, item) => {
        const status = normalizeString(item.status || 'unknown');
        statusAcc[status] = (statusAcc[status] || 0) + 1;
        return statusAcc;
      }, {}),
    };
  };

  return {
    [city1 || 'All Cities']: buildSummary(city1),
    [city2 || 'All Cities']: buildSummary(city2),
  };
}

export function usePropertyTaxAnalytics(data, tenant = 'All', city = 'All Cities') {
  return useMemo(() => {
    const filteredByTenant = filterByTenant(data, tenant);
    const cityFilter = normalizeString(city);
    const cityItems = cityFilter === 'all cities' ? filteredByTenant : filteredByTenant.filter((item) => normalizeString(item.city || item.tenant || item.ward) === cityFilter);

    return {
      filteredByTenant,
      totalProperties: getTotalProperties(filteredByTenant),
      approvedProperties: getApprovedProperties(filteredByTenant),
      rejectedProperties: getRejectedProperties(filteredByTenant),
      totalCollection: getTotalCollection(filteredByTenant),
      collectionPerCity: getCollectionPerCity(filteredByTenant),
      statusCountsPerCity: getStatusCountsPerCity(filteredByTenant),
      pendingCount: getPendingCount(filteredByTenant),
      approvalPercentage: getApprovalPercentage(filteredByTenant, city),
      compareToCity: (otherCity) => compareCities(filteredByTenant, city, otherCity),
      cityItems,
    };
  }, [data, tenant, city]);
}
