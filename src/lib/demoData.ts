import type { AuthUser, DashboardPeriod, DashboardStatePayload } from '../types/dashboard';

// Frontend-only demo account. This token is never sent to the backend;
// App.tsx detects it and renders labeled sample data instead of calling APIs.
export const DEMO_EMAIL = 'demo@factorytwin.local';
export const DEMO_PASSWORD = 'demo1234';
export const DEMO_TOKEN = 'demo-frontend-only';

export const DEMO_USER: AuthUser = {
  id: 0,
  username: 'demo',
  email: DEMO_EMAIL,
  role: 'demo (sample data)',
};

const scale = (period: DashboardPeriod) => (period === 'today' ? 1 : period === '7d' ? 6 : 24);

export function makeDemoState(period: DashboardPeriod): DashboardStatePayload {
  const s = scale(period);
  const labels =
    period === 'today'
      ? ['06:00', '08:00', '10:00', '12:00', '14:00', '16:00', '18:00', '20:00']
      : period === '7d'
        ? ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
        : ['Week 1', 'Week 2', 'Week 3', 'Week 4'];
  return {
    period,
    kpi: {
      period,
      totalOrders: 184 * s,
      outboundOrders: 112 * s,
      inboundOrders: 72 * s,
      todayTasks: 248,
      completionRate: 87.5,
      todayOutbound: 146,
      todayInbound: 102,
      ringCompletionRate: 87.5,
      totalErrors: 9 * s,
      pendingTasks: 18,
      pendingOutbound: 11,
      pendingInbound: 7,
      runningTasks: 13,
      runningOutbound: 8,
      runningInbound: 5,
      rackTotal: 4200,
      rackNormalPct: 82,
      rackOfflinePct: 4,
      rackAlertPct: 6,
      rackDisabledPct: 8,
      totalNotifications: 24,
      alertNotifications: 5,
      updatedAt: new Date().toISOString(),
    },
    orderTrends: labels.map((timeLabel, i) => ({
      timeLabel,
      outbound: (14 + ((i * 7) % 18)) * s,
      inbound: (9 + ((i * 5) % 12)) * s,
    })),
    errorTrends: labels.map((timeLabel, i) => ({
      timeLabel,
      stackerErrors: (i * 2) % 4,
      conveyorErrors: (i + 1) % 3,
    })),
    equipmentLiveStatus: [
      { category: 'stacker', offlineCount: 1, faultCount: 1, idleCount: 2, runningCount: 6, activeTotal: 10 },
      { category: 'conveyor', offlineCount: 0, faultCount: 1, idleCount: 3, runningCount: 8, activeTotal: 12 },
    ],
    equipmentItems: [
      ...[1, 2, 3, 4, 5, 6].map((n) => ({
        id: n,
        code: `SC-0${n} (sample)`,
        category: 'stacker' as const,
        totalTasks: 40 + n * 6,
        inboundTasks: 16 + n * 2,
        outboundTasks: 24 + n * 4,
        runtimeHours: 6 + n * 0.7,
        status: (n === 5 ? 'Fault' : n === 6 ? 'Standby' : 'Running') as 'Running' | 'Fault' | 'Standby',
        statusDetail: n === 5 ? 'Sample fault' : 'Sample',
        zoneLocation: `Aisle ${n}`,
        workMode: 'Auto',
        loadState: n % 2 ? 'Loaded' : 'Empty',
        aisleProgress: (n * 15) % 100,
        liftProgress: (n * 23) % 100,
      })),
      ...[1, 2, 3, 4, 5, 6].map((n) => ({
        id: 10 + n,
        code: `CV-0${n} (sample)`,
        category: 'conveyor' as const,
        totalTasks: 55 + n * 5,
        inboundTasks: 25 + n * 2,
        outboundTasks: 30 + n * 3,
        runtimeHours: 7 + n * 0.5,
        status: (n === 4 ? 'Fault' : 'Running') as 'Running' | 'Fault',
        statusDetail: 'Sample',
        zoneLocation: `Line ${n}`,
        workMode: 'Auto',
        loadState: n % 2 ? 'Loaded' : 'Empty',
        aisleProgress: (n * 17) % 100,
        liftProgress: 0,
      })),
    ],
    tasks: [
      { id: 1, orderNo: 'DEMO-1001', materialNo: 'MAT-SAMPLE-1', taskType: 'Outbound', location: 'A-01-03', status: 'Running', equipmentCode: 'SC-01', updatedAt: 'Sample' },
      { id: 2, orderNo: 'DEMO-1002', materialNo: 'MAT-SAMPLE-2', taskType: 'Inbound', location: 'B-02-01', status: 'Pending', equipmentCode: 'SC-02', updatedAt: 'Sample' },
      { id: 3, orderNo: 'DEMO-1003', materialNo: 'MAT-SAMPLE-3', taskType: 'Outbound', location: 'A-03-02', status: 'Completed', equipmentCode: 'CV-01', updatedAt: 'Sample' },
      { id: 4, orderNo: 'DEMO-1004', materialNo: 'MAT-SAMPLE-4', taskType: 'Inbound', location: 'C-01-04', status: 'Running', equipmentCode: 'CV-02', updatedAt: 'Sample' },
      { id: 5, orderNo: 'DEMO-1005', materialNo: 'MAT-SAMPLE-5', taskType: 'Outbound', location: 'B-04-02', status: 'Pending', equipmentCode: 'SC-03', updatedAt: 'Sample' },
      { id: 6, orderNo: 'DEMO-1006', materialNo: 'MAT-SAMPLE-6', taskType: 'Outbound', location: 'A-02-05', status: 'Completed', equipmentCode: 'SC-04', updatedAt: 'Sample' },
    ],
    notifications: [
      { id: 1, sourceCode: 'SC-05', severity: 'alert', title: 'Sample: stacker crane fault', referenceCode: 'DEMO-ALERT-1', occurredAt: 'Sample' },
      { id: 2, sourceCode: 'CV-04', severity: 'alert', title: 'Sample: conveyor jam warning', referenceCode: 'DEMO-ALERT-2', occurredAt: 'Sample' },
      { id: 3, sourceCode: 'WMS', severity: 'info', title: 'Sample: inbound wave completed', referenceCode: 'DEMO-INFO-1', occurredAt: 'Sample' },
      { id: 4, sourceCode: 'SC-01', severity: 'info', title: 'Sample: cycle time within target', referenceCode: 'DEMO-INFO-2', occurredAt: 'Sample' },
    ],
  };
}
