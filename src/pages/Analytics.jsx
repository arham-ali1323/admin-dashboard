import React from 'react';
import SalesLineChart from '../components/charts/SalesLineChart';
import CategoryBarChart from '../components/charts/CategoryBarChart';
import { monthlyRevenue, categorySales } from '../data/analytics';

function Analytics() {
  return (
    <div className="space-y-4 md:space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-1">Analytics</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Explore detailed performance metrics and trends.
        </p>
      </div>
      <section className="grid gap-4 lg:grid-cols-2">
        <SalesLineChart data={monthlyRevenue} />
        <CategoryBarChart data={categorySales} />
      </section>
    </div>
  );
}

export default Analytics;
