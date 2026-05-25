import { CheckCircle2, Home, IndianRupee, XCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { lazy, Suspense, useMemo, useState } from 'react';
import Navbar from '../components/Navbar.jsx';
import KPIcard from '../components/KPIcard.jsx';
import AnalyticsStatCard from '../components/AnalyticsStatCard.jsx';
import TenantFilter from '../components/TenantFilter.jsx';
import useFilteredData from '../hooks/useFilteredData.js';
import {
  formatCurrency,
  getTopCollectorCity,
  getMostRejectedCity,
  getRejectedPropertiesPerCity,
  getTopPendingCity,
  compareCities,
  getPropertyTypeDistribution,
  getAverageTaxPerCity,
} from '../utils/dataHelpers.js';
import properties from '../data/properties.json';

const CityCollectionBarChart = lazy(() => import('../components/Charts/CityCollectionBarChart.jsx'));
const CityStatusGroupedBarChart = lazy(() => import('../components/Charts/CityStatusGroupedBarChart.jsx'));
const PropertyTypeDistributionChart = lazy(() => import('../components/Charts/PropertyTypeDistributionChart.jsx'));
const MonthlyRegistrationTrend = lazy(() => import('../components/Charts/MonthlyRegistrationTrend.jsx'));
const WardHeatmapChart = lazy(() => import('../components/Charts/WardHeatmapChart.jsx'));
const AverageTaxPerCityChart = lazy(() => import('../components/Charts/AverageTaxPerCityChart.jsx'));
const TopLargePropertiesChart = lazy(() => import('../components/Charts/TopLargePropertiesChart.jsx'));
const AIChatAssistant = lazy(() => import('../components/AIChatAssistant.jsx'));

const kpiConfig = [
  { label: 'Total Properties Registered', key: 'totalProperties', icon: Home },
  { label: 'Total Approved', key: 'approvedCount', icon: CheckCircle2 },
  { label: 'Total Rejected', key: 'rejectedCount', icon: XCircle },
  {
    label: 'Total Collection (Rs)',
    key: 'totalCollection',
    icon: IndianRupee,
    formatter: (value) => formatCurrency(value),
  },
];

function Dashboard() {
  const [tenant, setTenant] = useState('All');
  const [city, setCity] = useState('All Cities');

  const cityOptions = useMemo(() => {
    const cities = Array.from(
      new Set(properties.map((item) => item.city || item.tenant).filter(Boolean))
    );
    return ['All Cities', ...cities.sort((a, b) => a.localeCompare(b))];
  }, []);

  const compareCityOptions = useMemo(
    () => cityOptions.filter((cityName) => cityName !== 'All Cities'),
    [cityOptions]
  );

  const [compareCityA, setCompareCityA] = useState(compareCityOptions[0] || 'All Cities');
  const [compareCityB, setCompareCityB] = useState(
    compareCityOptions[1] || compareCityOptions[0] || 'All Cities'
  );

  const { filteredData, totals, tenants } = useFilteredData(properties, tenant, city);

  const propertyTypes = useMemo(
    () => Array.from(new Set(filteredData.map((item) => item.property_type))),
    [filteredData]
  );

  const topCollectorCity = useMemo(() => getTopCollectorCity(filteredData), [filteredData]);
  const mostRejectedCity = useMemo(() => getMostRejectedCity(filteredData), [filteredData]);
  const rejectedByCity = useMemo(() => getRejectedPropertiesPerCity(filteredData), [filteredData]);
  const topPendingCity = useMemo(() => getTopPendingCity(filteredData), [filteredData]);
  const propertyTypeData = useMemo(() => getPropertyTypeDistribution(filteredData), [filteredData]);
  const averageTaxData = useMemo(() => getAverageTaxPerCity(filteredData), [filteredData]);
  const cityComparison = useMemo(
    () => compareCities(filteredData, compareCityA, compareCityB),
    [filteredData, compareCityA, compareCityB]
  );
  const compareAData = cityComparison[compareCityA] || cityComparison['All Cities'] || {};
  const compareBData = cityComparison[compareCityB] || cityComparison['All Cities'] || {};

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-6 text-slate-900 dark:bg-slate-950 dark:text-slate-100 sm:px-6 lg:px-8">
      <Navbar />

      <motion.main
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="mx-auto flex max-w-7xl flex-col gap-8"
      >
        <section className="rounded-3xl border border-slate-200/80 bg-white/90 p-6 shadow-soft backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/80">
          <div className="grid gap-6 lg:grid-cols-[1.4fr_0.6fr] lg:items-center">
            <div className="space-y-4">
              <p className="text-sm uppercase tracking-[0.28em] text-slate-500 dark:text-slate-400">
                UPYOG Multi-Tenant Analytics
              </p>
              <h1 className="text-4xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
                Property Tax Intelligence Hub
              </h1>
              <p className="max-w-3xl text-sm leading-6 text-slate-600 dark:text-slate-400">
                Discover tenant-level performance, city collections, approval trends, and advanced analytics with an AI assistant for sharper decision-making.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <TenantFilter label="Tenant Filter" options={tenants} value={tenant} onChange={setTenant} />
              <TenantFilter label="City Filter" options={cityOptions} value={city} onChange={setCity} />
            </div>
          </div>
        </section>

        <section className="grid gap-4 xl:grid-cols-4">
          {kpiConfig.map((item) => (
            <KPIcard
              key={item.key}
              label={item.label}
              value={totals[item.key]}
              icon={item.icon}
              formatter={item.formatter}
            />
          ))}
        </section>

        <section className="grid gap-6 xl:grid-cols-[2fr_1fr]">
          <div className="rounded-3xl border border-slate-200/80 bg-white/90 p-6 shadow-soft backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/80">
            <div className="flex flex-col gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Rejected properties</p>
                <h2 className="mt-2 text-xl font-semibold text-slate-900 dark:text-slate-100">Rejected count by city</h2>
              </div>
              <div className="grid gap-3">
                {rejectedByCity.slice(0, 6).map((item) => (
                  <div key={item.city} className="flex items-center justify-between rounded-3xl border border-slate-200/80 bg-slate-50 px-4 py-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950/80 dark:text-slate-100">
                    <span>{item.city}</span>
                    <span className="font-semibold text-slate-900 dark:text-slate-100">{item.count}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <AnalyticsStatCard
            label="Most pending city"
            value={topPendingCity.city}
            note={`${topPendingCity.count} pending properties`}
          />
        </section>

        <section className="rounded-3xl border border-slate-200/80 bg-white/90 p-6 shadow-soft backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/80">
          <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
            <div className="space-y-4">
              <p className="text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">City comparison</p>
              <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">Compare two cities side by side</h2>
              <p className="text-sm leading-6 text-slate-600 dark:text-slate-400">
                Select two cities to compare total properties, approvals, rejections, pending counts, and collection performance.
              </p>
              <div className="grid gap-4 sm:grid-cols-2">
                <TenantFilter label="City A" options={compareCityOptions} value={compareCityA} onChange={setCompareCityA} />
                <TenantFilter label="City B" options={compareCityOptions} value={compareCityB} onChange={setCompareCityB} />
              </div>
            </div>

            <div className="grid gap-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl border border-slate-200/80 bg-slate-50 p-5 dark:border-slate-700 dark:bg-slate-950/80">
                  <p className="text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">{compareCityA}</p>
                  <div className="mt-4 space-y-3">
                    <p className="text-sm text-slate-500 dark:text-slate-400">Total properties</p>
                    <p className="text-2xl font-semibold text-slate-900 dark:text-slate-100">{compareAData.totalProperties}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">Approved: {compareAData.approvedProperties}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">Rejected: {compareAData.rejectedProperties}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">Pending: {compareAData.pendingCount}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">Collected: {formatCurrency(compareAData.totalCollection)}</p>
                  </div>
                </div>
                <div className="rounded-3xl border border-slate-200/80 bg-slate-50 p-5 dark:border-slate-700 dark:bg-slate-950/80">
                  <p className="text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">{compareCityB}</p>
                  <div className="mt-4 space-y-3">
                    <p className="text-sm text-slate-500 dark:text-slate-400">Total properties</p>
                    <p className="text-2xl font-semibold text-slate-900 dark:text-slate-100">{compareBData.totalProperties}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">Approved: {compareBData.approvedProperties}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">Rejected: {compareBData.rejectedProperties}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">Pending: {compareBData.pendingCount}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">Collected: {formatCurrency(compareBData.totalCollection)}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-6 xl:grid-cols-[2fr_1fr]">
          <Suspense fallback={<ChartFallback />}>
            <CityCollectionBarChart data={filteredData} />
          </Suspense>
          <Suspense fallback={<ChartFallback />}>
            <CityStatusGroupedBarChart data={filteredData} />
          </Suspense>
        </section>

        <section className="grid gap-4 xl:grid-cols-4">
          <AnalyticsStatCard
            label="Top collector city"
            value={topCollectorCity.city}
            note={`Collection: ${formatCurrency(topCollectorCity.total)}`}
          />
          <AnalyticsStatCard
            label="Most rejected city"
            value={mostRejectedCity.city}
            note={`${mostRejectedCity.count} rejected properties`}
          />
          <AnalyticsStatCard
            label="Top property type"
            value={propertyTypeData[0]?.type || 'None'}
            note={`${propertyTypeData.length} categories`}
          />
          <AnalyticsStatCard
            label="Highest avg tax city"
            value={averageTaxData[0]?.city || 'None'}
            note={`Avg. ${formatCurrency(averageTaxData[0]?.averageTax || 0)}`}
          />
        </section>

        <section className="grid gap-6 xl:grid-cols-[2fr_1fr]">
          <div className="grid gap-6">
            <Suspense fallback={<ChartFallback />}>
              <PropertyTypeDistributionChart data={filteredData} />
            </Suspense>
            <div className="grid gap-6 xl:grid-cols-2">
              <Suspense fallback={<ChartFallback />}>
                <MonthlyRegistrationTrend data={filteredData} />
              </Suspense>
              <Suspense fallback={<ChartFallback />}>
                <WardHeatmapChart data={filteredData} />
              </Suspense>
            </div>
          </div>

          <div className="grid gap-6">
            <Suspense fallback={<ChartFallback />}>
              <AverageTaxPerCityChart data={filteredData} />
            </Suspense>
            <Suspense fallback={<ChartFallback />}>
              <TopLargePropertiesChart data={filteredData} />
            </Suspense>
          </div>
        </section>

        <section className="grid gap-6 xl:grid-cols-[2fr_1fr]">
          <Suspense fallback={<ChartFallback />}>
            <AIChatAssistant data={filteredData} />
          </Suspense>
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="rounded-3xl border border-slate-200/80 bg-white/90 p-6 shadow-soft backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/80"
          >
            <div className="space-y-6">
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Tenant Insights</p>
                <h2 className="mt-2 text-xl font-semibold text-slate-900 dark:text-slate-100">Filtered view summary</h2>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl bg-slate-50 p-5 dark:bg-slate-950/80">
                  <p className="text-sm text-slate-500 dark:text-slate-400">Selected Tenant</p>
                  <p className="mt-2 text-2xl font-semibold text-slate-900 dark:text-slate-100">{tenant}</p>
                </div>
                <div className="rounded-3xl bg-slate-50 p-5 dark:bg-slate-950/80">
                  <p className="text-sm text-slate-500 dark:text-slate-400">Property types shown</p>
                  <p className="mt-2 text-2xl font-semibold text-slate-900 dark:text-slate-100">{propertyTypes.length}</p>
                </div>
              </div>
              <div className="rounded-3xl bg-slate-50 p-5 text-sm leading-6 text-slate-600 dark:bg-slate-950/80 dark:text-slate-400">
                Use the AI assistant to surface questions like “Which city has the highest overdue balance?” or “What is the monthly registration pace for the selected tenant?”.
              </div>
            </div>
          </motion.div>
        </section>
      </motion.main>
    </div>
  );
}

function ChartFallback() {
  return (
    <div className="rounded-3xl border border-slate-200/80 bg-slate-100/80 p-8 shadow-soft dark:border-slate-800 dark:bg-slate-900/70">
      <div className="h-[360px] animate-pulse rounded-3xl bg-slate-200 dark:bg-slate-800" />
    </div>
  );
}

export default Dashboard;
