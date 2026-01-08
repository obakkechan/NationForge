/**
 * NationForge - Nation Core Class
 * 国家の中核クラス
 */

import { 
  Nation as INation, 
  GovernmentType, 
  VotingMethod,
  Citizen,
  Policy,
  Event,
  NationStats,
  Economy,
  SimulationState
} from '../types';
import { EconomyEngine } from './EconomyEngine';
import { GovernanceEngine } from './GovernanceEngine';
import { CitizenEngine } from './CitizenEngine';
import { EventEngine } from './EventEngine';
import { generateId } from '../utils/helpers';

export interface NationConfig {
  name: string;
  governmentType: GovernmentType;
  population: number;
  initialGDP: number;
  votingMethod?: VotingMethod;
}

export class Nation implements INation {
  id: string;
  name: string;
  flag?: string;
  motto?: string;
  founded: Date;
  government: any;
  population: number;
  citizens: Citizen[];
  territory: any;
  economy: Economy;
  policies: Policy[];
  constitution: any;
  relations: any[];
  stats: NationStats;

  private economyEngine: EconomyEngine;
  private governanceEngine: GovernanceEngine;
  private citizenEngine: CitizenEngine;
  private eventEngine: EventEngine;
  private simulationState: SimulationState;

  constructor(config: NationConfig) {
    this.id = generateId();
    this.name = config.name;
    this.founded = new Date();
    this.population = config.population;
    
    // 初期化
    this.government = {
      type: config.governmentType,
      votingMethod: config.votingMethod || VotingMethod.SIMPLE_MAJORITY,
    };

    this.citizens = [];
    this.policies = [];
    this.relations = [];

    // 経済の初期化
    this.economy = {
      gdp: config.initialGDP,
      gdpPerCapita: config.initialGDP / config.population,
      gdpGrowthRate: 0.02,
      inflation: 0.02,
      unemployment: 0.05,
      giniCoefficient: 0.35,
      nationalDebt: 0,
      budget: {
        total: config.initialGDP * 0.3,
        allocations: {
          education: 0.2,
          healthcare: 0.25,
          defense: 0.15,
          infrastructure: 0.15,
          welfare: 0.1,
          research: 0.05,
          environment: 0.05,
          culture: 0.03,
          other: 0.02,
        },
      },
      taxRevenue: 0,
      tradeBalance: 0,
    };

    // 統計の初期化
    this.stats = {
      happiness: 70,
      stability: 80,
      corruption: 20,
      freedomIndex: 70,
      environmentalQuality: 60,
      educationLevel: 60,
      healthcareQuality: 65,
      crimeRate: 30,
      militaryStrength: 50,
    };

    this.territory = {
      area: 100000,
      capital: `${this.name} City`,
      regions: [],
      naturalResources: [],
    };

    this.constitution = {
      preamble: `We, the people of ${this.name}, establish this constitution...`,
      articles: [],
      amendments: [],
      version: 1,
      lastModified: new Date(),
    };

    // エンジンの初期化
    this.economyEngine = new EconomyEngine(this);
    this.governanceEngine = new GovernanceEngine(this);
    this.citizenEngine = new CitizenEngine(this);
    this.eventEngine = new EventEngine(this);

    this.simulationState = {
      currentDate: new Date(),
      tick: 0,
      paused: false,
    };

    // 初期市民を生成
    this.citizenEngine.generateInitialPopulation();

    console.log(`🏛️ ${this.name} が建国されました！`);
    console.log(`👥 人口: ${this.population.toLocaleString()}`);
    console.log(`💰 GDP: $${this.economy.gdp.toLocaleString()}`);
    console.log(`🏛️ 政治体制: ${this.government.type}`);
  }

  /**
   * 政策を実装する
   */
  implementPolicy(policy: Policy): void {
    this.policies.push(policy);
    policy.implementedAt = new Date();
    
    console.log(`📜 新しい政策「${policy.name}」が実施されました`);
    
    // 政策の効果を適用
    this.applyPolicyEffects(policy);
  }

  /**
   * シミュレーションを実行
   * @param days シミュレートする日数
   */
  simulate(days: number): void {
    console.log(`\n🔄 ${days}日間のシミュレーションを開始します...\n`);

    for (let day = 0; day < days; day++) {
      this.tick();
      
      // 進捗表示（30日ごと）
      if ((day + 1) % 30 === 0) {
        console.log(`📅 ${day + 1}日経過 (${Math.round(((day + 1) / days) * 100)}%)`);
      }
    }

    console.log(`\n✅ シミュレーション完了！\n`);
    this.displayStats();
  }

  /**
   * 1ティック（1日）進める
   */
  private tick(): void {
    this.simulationState.tick++;
    this.simulationState.currentDate.setDate(
      this.simulationState.currentDate.getDate() + 1
    );

    // 各エンジンを更新
    this.economyEngine.update();
    this.citizenEngine.update();
    this.governanceEngine.update();
    
    // ランダムイベント
    if (Math.random() < 0.01) { // 1%の確率
      const event = this.eventEngine.generateRandomEvent();
      this.handleEvent(event);
    }
  }

  /**
   * 政策効果を適用
   */
  private applyPolicyEffects(policy: Policy): void {
    for (const effect of policy.effects) {
      const parts = effect.target.split('.');
      let target: any = this;
      
      for (let i = 0; i < parts.length - 1; i++) {
        target = target[parts[i]];
      }
      
      const finalKey = parts[parts.length - 1];
      
      if (effect.type === 'percentage') {
        target[finalKey] *= (1 + effect.modifier);
      } else {
        target[finalKey] += effect.modifier;
      }
    }
  }

  /**
   * イベントを処理
   */
  private handleEvent(event: Event): void {
    console.log(`\n⚠️ イベント発生: ${event.title}`);
    console.log(`   ${event.description}\n`);

    for (const effect of event.effects) {
      this.applyEventEffect(effect);
    }
  }

  /**
   * イベント効果を適用
   */
  private applyEventEffect(effect: any): void {
    const parts = effect.target.split('.');
    let target: any = this;
    
    for (let i = 0; i < parts.length - 1; i++) {
      target = target[parts[i]];
    }
    
    const finalKey = parts[parts.length - 1];
    target[finalKey] += effect.change;
  }

  /**
   * 統計を表示
   */
  displayStats(): void {
    console.log('═══════════════════════════════════════');
    console.log(`📊 ${this.name} の統計`);
    console.log('═══════════════════════════════════════');
    console.log(`\n💰 経済指標:`);
    console.log(`   GDP: $${this.economy.gdp.toLocaleString()}`);
    console.log(`   一人当たりGDP: $${Math.round(this.economy.gdpPerCapita).toLocaleString()}`);
    console.log(`   GDP成長率: ${(this.economy.gdpGrowthRate * 100).toFixed(2)}%`);
    console.log(`   インフレ率: ${(this.economy.inflation * 100).toFixed(2)}%`);
    console.log(`   失業率: ${(this.economy.unemployment * 100).toFixed(2)}%`);
    
    console.log(`\n😊 社会指標:`);
    console.log(`   幸福度: ${this.stats.happiness.toFixed(1)}/100`);
    console.log(`   安定性: ${this.stats.stability.toFixed(1)}/100`);
    console.log(`   自由度: ${this.stats.freedomIndex.toFixed(1)}/100`);
    console.log(`   教育水準: ${this.stats.educationLevel.toFixed(1)}/100`);
    console.log(`   医療品質: ${this.stats.healthcareQuality.toFixed(1)}/100`);
    
    console.log(`\n🏛️ 統治:`);
    console.log(`   政治体制: ${this.government.type}`);
    console.log(`   実施政策数: ${this.policies.length}`);
    console.log(`   汚職度: ${this.stats.corruption.toFixed(1)}/100`);
    
    console.log(`\n👥 人口:`);
    console.log(`   総人口: ${this.population.toLocaleString()}人`);
    console.log(`   市民数: ${this.citizens.length.toLocaleString()}人`);
    
    console.log('═══════════════════════════════════════\n');
  }

  /**
   * 統計情報を取得
   */
  getStats() {
    return {
      name: this.name,
      population: this.population,
      economy: this.economy,
      stats: this.stats,
      government: this.government,
      policies: this.policies.length,
      simulationTick: this.simulationState.tick,
      currentDate: this.simulationState.currentDate,
    };
  }
}
