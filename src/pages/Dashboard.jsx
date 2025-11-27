import React from 'react';
import MetricCard from '../components/cards/MetricCard';
import SalesLineChart from '../components/charts/SalesLineChart';
import CategoryBarChart from '../components/charts/CategoryBarChart';
import DataTable from '../components/tables/DataTable';
import { kpiMetrics, monthlyRevenue, categorySales, recentOrders } from '../data/analytics';

function Dashboard() {
  const columns = [
    { Header: 'Order ID', accessor: 'id' },
    { Header: 'Customer', accessor: 'customer' },
    { Header: 'Date', accessor: 'date' },
    {
      Header: 'Amount',
      accessor: 'amount',
      Cell: (row) => `$${row.amount.toLocaleString()}`,
    },
    { Header: 'Status', accessor: 'status' },
  ];

  return (
    <div className="space-y-4 md:space-y-6">
      <section className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
        {kpiMetrics.map((metric) => (
          <MetricCard
            key={metric.id}
            label={metric.label}
            value={metric.value}
            trend={metric.trend}
            trendLabel={metric.trendLabel}
          />
        ))}
      </section>

      <section className="grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <SalesLineChart data={monthlyRevenue} />
        </div>
        <div>
          <CategoryBarChart data={categorySales} />
        </div>
      </section>

      <section>
        <DataTable columns={columns} data={recentOrders} />
      </section>
    </div>
  );
}

export default Dashboard;
