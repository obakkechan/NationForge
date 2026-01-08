/**
 * NationForge - Main Entry Point
 * メインエントリーポイント
 */

import { Nation } from './core/Nation';
import { GovernmentType, PolicyCategory } from './types';

export { Nation, GovernmentType };
export * from './types';
export * from './core/EconomyEngine';
export * from './core/GovernanceEngine';
export * from './core/CitizenEngine';
export * from './core/EventEngine';

/**
 * クイックスタート例
 */
export function quickStart() {
  console.log('🏛️ NationForge へようこそ！\n');

  // 新しい国を作成
  const myNation = new Nation({
    name: 'ユートピア共和国',
    governmentType: GovernmentType.DEMOCRACY,
    population: 5000000,
    initialGDP: 250000000000, // 2500億ドル
  });

  // 教育政策を実施
  myNation.implementPolicy({
    id: 'edu_001',
    name: '教育予算増加',
    category: PolicyCategory.EDUCATION,
    description: '教育への投資を50%増加させます',
    effects: [
      {
        target: 'stats.educationLevel',
        modifier: 0.5,
        type: 'percentage',
      },
    ],
    cost: 10000000000,
  });

  // 医療政策を実施
  myNation.implementPolicy({
    id: 'health_001',
    name: '国民皆保険制度',
    category: PolicyCategory.HEALTHCARE,
    description: '全ての市民に医療保険を提供します',
    effects: [
      {
        target: 'stats.healthcareQuality',
        modifier: 0.3,
        type: 'percentage',
      },
      {
        target: 'stats.happiness',
        modifier: 10,
        type: 'absolute',
      },
    ],
    cost: 15000000000,
  });

  // 1年間シミュレーション
  myNation.simulate(365);

  return myNation;
}

// CLIから直接実行された場合
if (require.main === module) {
  quickStart();
}
