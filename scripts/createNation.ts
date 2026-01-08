#!/usr/bin/env node

/**
 * NationForge - Create Nation Script
 * 国家作成スクリプト
 */

import * as readline from 'readline';
import { Nation } from '../src/core/Nation';
import { GovernmentType, VotingMethod } from '../src/types';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function question(query: string): Promise<string> {
  return new Promise(resolve => rl.question(query, resolve));
}

async function main() {
  console.log('╔════════════════════════════════════════╗');
  console.log('║    🏛️  NationForge 国家作成ツール    ║');
  console.log('╚════════════════════════════════════════╝\n');

  // 国名
  const name = await question('国の名前を入力してください: ');

  // 政治体制
  console.log('\n利用可能な政治体制:');
  console.log('1. 民主主義 (Democracy)');
  console.log('2. 君主制 (Monarchy)');
  console.log('3. テクノクラシー (Technocracy)');
  console.log('4. メリトクラシー (Meritocracy)');
  console.log('5. ハイブリッド (Hybrid)');
  
  const govChoice = await question('\n政治体制を選択してください (1-5): ');
  const govTypes = [
    GovernmentType.DEMOCRACY,
    GovernmentType.MONARCHY,
    GovernmentType.TECHNOCRACY,
    GovernmentType.MERITOCRACY,
    GovernmentType.HYBRID,
  ];
  const governmentType = govTypes[parseInt(govChoice) - 1] || GovernmentType.DEMOCRACY;

  // 人口
  const populationStr = await question('\n初期人口を入力してください (例: 5000000): ');
  const population = parseInt(populationStr) || 5000000;

  // GDP
  const gdpStr = await question('初期GDP（ドル）を入力してください (例: 250000000000): ');
  const initialGDP = parseInt(gdpStr) || 250000000000;

  console.log('\n🏗️ 国家を建国中...\n');

  // 国を作成
  const nation = new Nation({
    name,
    governmentType,
    population,
    initialGDP,
  });

  console.log('\n✅ 国家の建国が完了しました！');
  
  // シミュレーション
  const simulate = await question('\nシミュレーションを実行しますか？ (y/n): ');
  
  if (simulate.toLowerCase() === 'y') {
    const daysStr = await question('何日間シミュレートしますか？ (例: 365): ');
    const days = parseInt(daysStr) || 365;
    
    nation.simulate(days);
  } else {
    nation.displayStats();
  }

  rl.close();
}

main().catch(console.error);
