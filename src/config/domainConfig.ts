/**
 * FactoryTwin · Domain configuration
 *
 * Single source of truth for the FactoryTwin digital-twin product identity,
 * its Material 3 accent mapping, and the feature surface it exposes.
 * Display-only constants — never mutate business/API/DB logic.
 */
export const domainConfig = {
  appName: 'FactoryTwin',
  tagline: 'Real-time 3D AS/RS Smart Factory Digital Twin dashboard',
  domain: 'factory-digital-twin',
  accent: 'var(--m3-primary)',
  accentContainer: 'var(--m3-primary-container)',
  surface: 'var(--m3-surface-container-low)',
  outline: 'var(--m3-outline-variant)',
  features: ['3D AS/RS scene', 'Socket.IO telemetry', 'KPI tiles', 'Swagger API'],
  radius: {
    button: 'rounded-lg',
    card: 'rounded-xl',
  },
} as const;
