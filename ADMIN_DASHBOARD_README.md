# Admin Dashboard - Supplier Management

A modular, component-based admin dashboard built with Next.js, React, and Tailwind CSS.

## 📁 Project Structure

```
app/admin/
├── components/          # Reusable UI components (max 150-200 lines each)
│   ├── Sidebar.tsx     # Navigation sidebar
│   ├── Header.tsx      # Page header
│   ├── StatCard.tsx    # Statistics card widget
│   ├── SupplierTable.tsx # Supplier listing table
│   ├── ChartCard.tsx   # Chart container wrapper
│   ├── HealthOverview.tsx # Supplier health donut chart
│   ├── SpendByCategory.tsx # Spend analysis bar chart
│   ├── MaterialRiskMonitor.tsx # Risk tracking component
│   ├── ContractRenewals.tsx # Contract management widget
│   ├── PriceChangeAlert.tsx # Price monitoring component
│   ├── RecentActivity.tsx # Activity feed
│   ├── QuickActions.tsx # Action buttons grid
│   └── index.ts        # Component exports
├── dashboard/
│   └── page.tsx        # Main dashboard page
├── types/
│   └── index.ts        # TypeScript interfaces
├── data/
│   └── index.ts        # Mock data and sample records
├── lib/                # Utility functions (for future use)
└── layout.tsx          # Admin layout wrapper
```

## 🎨 Component Overview

### Core Components

| Component | Purpose | Size |
|-----------|---------|------|
| **Sidebar** | Navigation menu with 13 menu items | ~45 lines |
| **Header** | Page title and subtitle display | ~15 lines |
| **StatCard** | KPI metric card with trend indicator | ~30 lines |
| **SupplierTable** | Data table with 38 suppliers, sorting, and actions | ~70 lines |

### Chart & Widget Components

| Component | Purpose | Size |
|-----------|---------|------|
| **HealthOverview** | Donut chart for supplier health distribution | ~60 lines |
| **SpendByCategory** | Horizontal bar chart for expense breakdown | ~40 lines |
| **MaterialRiskMonitor** | Risk level indicator with status badges | ~35 lines |
| **ContractRenewals** | Upcoming contract renewal tracking | ~45 lines |
| **PriceChangeAlert** | Price change monitoring with trend icons | ~35 lines |
| **RecentActivity** | Activity feed with timestamps | ~30 lines |
| **QuickActions** | Action button grid (4 buttons) | ~35 lines |

## 📊 Key Features

- **8 KPI Cards** - Total Suppliers, Active, Preferred, and Monthly Spend metrics
- **4 Data Widgets** - Health overview, spending, risks, and contracts
- **Supplier Table** - Full list with filtering, status badges, and actions
- **Responsive Design** - Tailwind CSS grid layouts that adapt to screen size
- **Mock Data** - Realistic sample data for 38 suppliers and various metrics
- **Modular Components** - Each component is self-contained and reusable
- **Type Safety** - Full TypeScript support with custom types

## 🚀 Getting Started

### Install Dependencies
```bash
npm install
```

### Run Development Server
```bash
npm run dev
```

Visit `http://localhost:3000/admin/dashboard`

### Build for Production
```bash
npm run build
npm start
```

## 📝 Data Structure

### Supplier Interface
```typescript
interface Supplier {
  id: string;
  name: string;
  category: 'Raw Material' | 'Packaging' | 'Logistics' | 'Service Providers';
  materialsSupplied: string;
  rating: number;        // 0-5
  healthScore: number;   // 0-100
  monthlySpend: number;
  status: 'Active' | 'Inactive' | 'On Hold';
}
```

## 🛠️ Customization

### Adding a New Chart
1. Create component in `components/`
2. Define data interface in `types/index.ts`
3. Add sample data in `data/index.ts`
4. Import and use in `dashboard/page.tsx`

### Styling
- Uses Tailwind CSS utility classes
- Colors: Gray scale, green (success), red (error), blue (info)
- Spacing follows Tailwind's rem scale
- Responsive breakpoints: `sm:`, `md:`, `lg:`, `xl:`

### Integration Points
- Replace mock data in `data/index.ts` with API calls
- Update sidebar links in `Sidebar.tsx` with actual routes
- Connect action buttons to proper form/modal pages

## 📦 Dependencies

- **Next.js 16.2** - React framework
- **React 19.2** - UI library
- **Tailwind CSS 4** - Styling
- **TypeScript 5** - Type safety

## 🎯 Future Enhancements

- [ ] Add real API integration
- [ ] Implement search and filtering
- [ ] Add pagination for supplier table
- [ ] Create detail pages for each supplier
- [ ] Add export to CSV/PDF functionality
- [ ] Implement real-time data refresh
- [ ] Add dark mode support
