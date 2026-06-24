 'use client';

import {
	Header,
	StatCard,
	SupplierTable,
	ChartCard,
	HealthOverview,
	SpendByCategory,
	MaterialRiskMonitor,
	ContractRenewals,
	PriceChangeAlert,
	RecentActivity,
	QuickActions,
} from '@/components';

import {
	suppliers,
	healthOverviewData,
	spendByCategory,
	materialRiskData,
	contractRenewals,
	priceAlerts,
	recentActivity,
} from '../data';

export default function Dashboard() {
	return (
		<div className="min-h-screen bg-gray-50">
			<Header
				title="Supplier Management"
				subtitle="Manage and evaluate your suppliers and business partners"
			/>

			<div className="max-w-7xl mx-auto px-6 py-8 space-y-8">

				{/* ─── Stats Section ───────────────────────────── */}
				<section>
					<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
						<StatCard
							label="Total Suppliers"
							value="38"
							change={1}
							icon="📦"
						/>
						<StatCard
							label="Active Suppliers"
							value="8"
							change={8}
							icon="✅"
						/>
						<StatCard
							label="Preferred Suppliers"
							value="12"
							change={7}
							icon="⭐"
						/>
						<StatCard
							label="Monthly Spend"
							value="₹2,21,850"
							change={-3}
							icon="💰"
						/>
					</div>
				</section>

				{/* ─── Charts Row 1 ────────────────────────────── */}
				<section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
					<ChartCard 
						title="Supplier Health Overview" 
						subtitle="Performance score across all vendors"
						badge={{ text: 'Live', color: 'green' }}
						action={{ label: 'View Report', onClick: () => {} }}
					>
						<HealthOverview data={healthOverviewData} />
					</ChartCard>

					<ChartCard 
						title="Spend by Category"
						subtitle="Distribution across product lines"
						badge={{ text: 'FY 2026', color: 'purple' }}
					>
						<SpendByCategory data={spendByCategory} />
					</ChartCard>
				</section>

				{/* ─── Charts Row 2 ────────────────────────────── */}
				<section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
					<ChartCard 
						title="Material Risk Monitor"
						subtitle="Flagged items requiring attention"
						badge={{ text: '3 Critical', color: 'red' }}
						action={{ label: 'Manage', onClick: () => {} }}
					>
						<MaterialRiskMonitor data={materialRiskData} />
					</ChartCard>

					<ChartCard 
						title="Upcoming Contract Renewals"
						subtitle="Expiring within 90 days"
						badge={{ text: '5 Pending', color: 'amber' }}
					>
						<ContractRenewals data={contractRenewals} />
					</ChartCard>
				</section>

				{/* ─── Alerts & Activity ───────────────────────── */}
				<section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
					<ChartCard 
						title="Price Change Alert"
						subtitle="Recent supplier price updates"
						variant="glass"
					>
						<PriceChangeAlert data={priceAlerts} />
					</ChartCard>

					<ChartCard 
						title="Recent Activity"
						subtitle="Latest actions and updates"
						variant="glass"
					>
						<RecentActivity data={recentActivity} />
					</ChartCard>
				</section>

				{/* ─── Quick Actions ───────────────────────────── */}
				<section>
					<div className="flex items-center justify-between mb-4">
						<h3 className="text-lg font-semibold text-gray-900">Quick Actions</h3>
						<span className="text-sm text-gray-500">Frequently used tasks</span>
					</div>
					<QuickActions />
				</section>

				{/* ─── Suppliers Table ───────────────────────────── */}
				<section>
					<div className="flex items-center justify-between mb-4">
						<div>
							<h3 className="text-lg font-semibold text-gray-900">All Suppliers</h3>
							<p className="text-sm text-gray-500 mt-0.5">Showing 1 to 8 of 38 suppliers</p>
						</div>
						<div className="flex items-center gap-3">
							<button className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
								Export
							</button>
							<button className="px-4 py-2 bg-indigo-600 rounded-lg text-sm font-medium text-white hover:bg-indigo-700 transition-colors">
								Add Supplier
							</button>
						</div>
					</div>
					<SupplierTable suppliers={suppliers} />
				</section>

			</div>
		</div>
	);
}

