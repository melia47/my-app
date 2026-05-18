/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum Screen {
  HEALTH = 'HEALTH',
  RELAX = 'RELAX',
  REVIEW = 'REVIEW',
}

export interface VitalHistory {
  time: string;
  stress: number; // 0-100
  physiological: number; // 0-100
  heartRate: number;
}

export interface DailySummary {
  period: 'Morning' | 'Afternoon' | 'Evening';
  description: string;
  suggestion: string;
  color: string;
}

export const SUMMARIES: DailySummary[] = [
  {
    period: 'Morning',
    description: 'Deeply calm start. Heart rate stabilized at 68 bpm.',
    suggestion: 'Stable for 4 hours',
    color: 'bg-blue-200',
  },
  {
    period: 'Afternoon',
    description: 'Mild excitement during family call.',
    suggestion: 'Peak activity at 2:30 PM',
    color: 'bg-yellow-200',
  },
  {
    period: 'Evening',
    description: 'Slight stress detected. Suggested breathing exercises.',
    suggestion: '15 min duration',
    color: 'bg-red-200',
  },
];
