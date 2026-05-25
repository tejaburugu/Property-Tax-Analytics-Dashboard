import { useMemo } from 'react';

const APPROVED_STATUSES = new Set(['approved', 'active', 'closed']);
const REJECTED_STATUSES = new Set(['rejected', 'denied']);

function normalizeText(value) {
  return String(value || '').trim().toLowerCase();
}

function useFilteredData(data, tenantFilter, cityFilter) {
  return useMemo(() => {
    const normalizedTenant = normalizeText(tenantFilter);
    const normalizedCity = normalizeText(cityFilter);

    const filteredData = (data || []).filter((item) => {
      const matchesTenant = normalizedTenant === 'all' || normalizeText(item.tenant) === normalizedTenant;
      const matchesCity = normalizedCity === 'all cities' || normalizeText(item.city || item.tenant) === normalizedCity;
      return matchesTenant && matchesCity;
    });

    const totals = filteredData.reduce(
      (acc, item) => {
        const status = normalizeText(item.status);
        const approved = APPROVED_STATUSES.has(status) ? 1 : 0;
        const rejected = REJECTED_STATUSES.has(status) ? 1 : 0;

        acc.totalProperties += 1;
        acc.totalAnnualTax += Number(item.annual_tax_inr || 0);
        acc.totalCollection += Number(item.collection_inr || 0);
        acc.approvedCount += approved;
        acc.rejectedCount += rejected;
        acc.wardSet.add(item.ward);

        return acc;
      },
      {
        totalProperties: 0,
        totalAnnualTax: 0,
        totalCollection: 0,
        approvedCount: 0,
        rejectedCount: 0,
        wardSet: new Set(),
      }
    );

    const totalsWithWardCount = {
      totalProperties: totals.totalProperties,
      totalAnnualTax: totals.totalAnnualTax,
      totalCollection: totals.totalCollection,
      approvedCount: totals.approvedCount,
      rejectedCount: totals.rejectedCount,
      wardCount: totals.wardSet.size,
    };

    const tenants = Array.from(new Set((data || []).map((item) => item.tenant || item.city))).sort();
    tenants.unshift('All');

    return { filteredData, totals: totalsWithWardCount, tenants };
  }, [data, tenantFilter, cityFilter]);
}

export default useFilteredData;
