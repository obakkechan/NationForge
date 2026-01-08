/**
 * NationForge - Event Engine
 * イベント生成・管理エンジン
 */

import { Nation } from './Nation';
import { Event, EventType, EventEffect } from '../types';
import { generateId, randomChoice } from '../utils/helpers';

export class EventEngine {
  private nation: Nation;
  private eventHistory: Event[] = [];

  constructor(nation: Nation) {
    this.nation = nation;
  }

  /**
   * ランダムなイベントを生成
   */
  generateRandomEvent(): Event {
    const eventType = randomChoice(Object.values(EventType));
    
    switch (eventType) {
      case EventType.NATURAL_DISASTER:
        return this.generateNaturalDisaster();
      case EventType.ECONOMIC_CRISIS:
        return this.generateEconomicCrisis();
      case EventType.TECHNOLOGICAL_BREAKTHROUGH:
        return this.generateTechBreakthrough();
      case EventType.SOCIAL_MOVEMENT:
        return this.generateSocialMovement();
      default:
        return this.generateEconomicCrisis();
    }
  }

  /**
   * 自然災害イベント
   */
  private generateNaturalDisaster(): Event {
    const disasters = [
      { name: '地震', gdpImpact: -0.05, happinessImpact: -10 },
      { name: '洪水', gdpImpact: -0.03, happinessImpact: -8 },
      { name: '干ばつ', gdpImpact: -0.04, happinessImpact: -7 },
      { name: '台風', gdpImpact: -0.02, happinessImpact: -5 },
    ];

    const disaster = randomChoice(disasters);

    return {
      id: generateId(),
      type: EventType.NATURAL_DISASTER,
      title: `${disaster.name}が発生`,
      description: `国内で大規模な${disaster.name}が発生しました。経済と市民生活に影響が出ています。`,
      timestamp: new Date(),
      effects: [
        {
          target: 'economy.gdp',
          change: this.nation.economy.gdp * disaster.gdpImpact,
        },
        {
          target: 'stats.happiness',
          change: disaster.happinessImpact,
        },
      ],
    };
  }

  /**
   * 経済危機イベント
   */
  private generateEconomicCrisis(): Event {
    const crises = [
      { name: '株式市場の暴落', gdpImpact: -0.08, unemploymentIncrease: 0.03 },
      { name: '銀行危機', gdpImpact: -0.06, unemploymentIncrease: 0.02 },
      { name: '通貨危機', gdpImpact: -0.10, unemploymentIncrease: 0.04 },
    ];

    const crisis = randomChoice(crises);

    return {
      id: generateId(),
      type: EventType.ECONOMIC_CRISIS,
      title: `経済危機: ${crisis.name}`,
      description: `${crisis.name}により、国内経済が混乱しています。`,
      timestamp: new Date(),
      effects: [
        {
          target: 'economy.gdp',
          change: this.nation.economy.gdp * crisis.gdpImpact,
        },
        {
          target: 'economy.unemployment',
          change: crisis.unemploymentIncrease,
        },
        {
          target: 'stats.stability',
          change: -15,
        },
      ],
    };
  }

  /**
   * 技術革新イベント
   */
  private generateTechBreakthrough(): Event {
    const breakthroughs = [
      { name: '新エネルギー技術', gdpBoost: 0.05, environmentBoost: 10 },
      { name: '医療技術の革新', healthcareBoost: 15, happinessBoost: 8 },
      { name: 'AI技術の進歩', gdpBoost: 0.07, educationBoost: 10 },
      { name: '農業技術の改善', gdpBoost: 0.03, happinessBoost: 5 },
    ];

    const breakthrough = randomChoice(breakthroughs);
    const effects: EventEffect[] = [];

    if (breakthrough.gdpBoost) {
      effects.push({
        target: 'economy.gdp',
        change: this.nation.economy.gdp * breakthrough.gdpBoost,
      });
    }

    if (breakthrough.environmentBoost) {
      effects.push({
        target: 'stats.environmentalQuality',
        change: breakthrough.environmentBoost,
      });
    }

    if (breakthrough.healthcareBoost) {
      effects.push({
        target: 'stats.healthcareQuality',
        change: breakthrough.healthcareBoost,
      });
    }

    if (breakthrough.educationBoost) {
      effects.push({
        target: 'stats.educationLevel',
        change: breakthrough.educationBoost,
      });
    }

    if (breakthrough.happinessBoost) {
      effects.push({
        target: 'stats.happiness',
        change: breakthrough.happinessBoost,
      });
    }

    return {
      id: generateId(),
      type: EventType.TECHNOLOGICAL_BREAKTHROUGH,
      title: `技術革新: ${breakthrough.name}`,
      description: `${breakthrough.name}の開発に成功しました！国家の発展に大きく貢献するでしょう。`,
      timestamp: new Date(),
      effects,
    };
  }

  /**
   * 社会運動イベント
   */
  private generateSocialMovement(): Event {
    const movements = [
      { name: '労働者ストライキ', stabilityImpact: -10, economicImpact: -0.02 },
      { name: '環境保護運動', environmentBoost: 5, happinessBoost: 3 },
      { name: '教育改革運動', educationBoost: 8, happinessBoost: 5 },
      { name: '反汚職デモ', corruptionDecrease: -5, stabilityImpact: -5 },
    ];

    const movement = randomChoice(movements);
    const effects: EventEffect[] = [];

    if (movement.stabilityImpact) {
      effects.push({
        target: 'stats.stability',
        change: movement.stabilityImpact,
      });
    }

    if (movement.economicImpact) {
      effects.push({
        target: 'economy.gdp',
        change: this.nation.economy.gdp * movement.economicImpact,
      });
    }

    if (movement.environmentBoost) {
      effects.push({
        target: 'stats.environmentalQuality',
        change: movement.environmentBoost,
      });
    }

    if (movement.educationBoost) {
      effects.push({
        target: 'stats.educationLevel',
        change: movement.educationBoost,
      });
    }

    if (movement.happinessBoost) {
      effects.push({
        target: 'stats.happiness',
        change: movement.happinessBoost,
      });
    }

    if (movement.corruptionDecrease) {
      effects.push({
        target: 'stats.corruption',
        change: movement.corruptionDecrease,
      });
    }

    return {
      id: generateId(),
      type: EventType.SOCIAL_MOVEMENT,
      title: `社会運動: ${movement.name}`,
      description: `国内で${movement.name}が発生しています。`,
      timestamp: new Date(),
      effects,
    };
  }

  /**
   * イベント履歴に追加
   */
  addToHistory(event: Event): void {
    this.eventHistory.push(event);
  }

  /**
   * イベント履歴を取得
   */
  getHistory(): Event[] {
    return this.eventHistory;
  }
}
