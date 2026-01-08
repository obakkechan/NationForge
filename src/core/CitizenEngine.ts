/**
 * NationForge - Citizen Engine
 * 市民AIエンジン
 */

import { Nation } from './Nation';
import { Citizen, Occupation, PoliticalLeaning, CitizenTrait } from '../types';
import { generateId, randomChoice, randomInt } from '../utils/helpers';

export class CitizenEngine {
  private nation: Nation;
  private readonly SAMPLE_SIZE = 1000; // シミュレーションする市民のサンプル数

  constructor(nation: Nation) {
    this.nation = nation;
  }

  /**
   * 初期人口を生成
   */
  generateInitialPopulation(): void {
    const sampleSize = Math.min(this.SAMPLE_SIZE, this.nation.population);
    
    for (let i = 0; i < sampleSize; i++) {
      const citizen = this.generateCitizen();
      this.nation.citizens.push(citizen);
    }

    console.log(`👥 ${sampleSize}人の市民を生成しました（サンプル）`);
  }

  /**
   * ランダムな市民を生成
   */
  private generateCitizen(): Citizen {
    const firstNames = ['太郎', '花子', 'ジョン', 'メアリー', '明', '美咲', 'アレックス', 'サラ'];
    const lastNames = ['佐藤', '田中', 'Smith', 'Johnson', '李', 'ガルシア', 'Wang', 'Kim'];

    const age = randomInt(18, 80);
    const occupation = this.determineOccupation(age);
    const income = this.calculateIncome(occupation, age);

    return {
      id: generateId(),
      name: `${randomChoice(firstNames)} ${randomChoice(lastNames)}`,
      age,
      occupation,
      income,
      wealth: income * randomInt(2, 10),
      happiness: randomInt(40, 90),
      politicalLeaning: randomChoice(Object.values(PoliticalLeaning)),
      votingHistory: [],
      traits: this.generateTraits(),
    };
  }

  /**
   * 年齢に基づいて職業を決定
   */
  private determineOccupation(age: number): Occupation {
    if (age < 22) return Occupation.STUDENT;
    if (age > 65) return Occupation.RETIRED;

    const occupations = [
      Occupation.WORKER,
      Occupation.PROFESSIONAL,
      Occupation.FARMER,
      Occupation.ENTREPRENEUR,
      Occupation.ARTIST,
      Occupation.SCIENTIST,
    ];

    return randomChoice(occupations);
  }

  /**
   * 職業と年齢に基づいて収入を計算
   */
  private calculateIncome(occupation: Occupation, age: number): number {
    const baseIncomes: Record<Occupation, number> = {
      [Occupation.FARMER]: 30000,
      [Occupation.WORKER]: 40000,
      [Occupation.PROFESSIONAL]: 70000,
      [Occupation.ENTREPRENEUR]: 90000,
      [Occupation.ARTIST]: 35000,
      [Occupation.SCIENTIST]: 80000,
      [Occupation.POLITICIAN]: 100000,
      [Occupation.STUDENT]: 0,
      [Occupation.RETIRED]: 25000,
      [Occupation.UNEMPLOYED]: 0,
    };

    const baseIncome = baseIncomes[occupation];
    const experienceMultiplier = 1 + ((age - 22) / 100);

    return Math.round(baseIncome * experienceMultiplier * (0.8 + Math.random() * 0.4));
  }

  /**
   * 市民の特性を生成
   */
  private generateTraits(): CitizenTrait[] {
    const traits: CitizenTrait[] = [];
    const numTraits = randomInt(1, 3);

    const availableTraits = Object.values(CitizenTrait);

    for (let i = 0; i < numTraits; i++) {
      const trait = randomChoice(availableTraits);
      if (!traits.includes(trait)) {
        traits.push(trait);
      }
    }

    return traits;
  }

  /**
   * 市民システムを更新
   */
  update(): void {
    this.updateHappiness();
    this.simulateDemographics();
  }

  /**
   * 市民の幸福度を更新
   */
  private updateHappiness(): void {
    let totalHappiness = 0;

    for (const citizen of this.nation.citizens) {
      // 経済状況による影響
      const incomeHappiness = Math.min(100, citizen.income / 1000);
      
      // 失業率による影響
      const unemploymentImpact = (0.05 - this.nation.economy.unemployment) * 100;
      
      // 政府の政策による影響
      const policyImpact = this.nation.stats.freedomIndex * 0.3;
      
      // 社会サービスによる影響
      const servicesImpact = (
        this.nation.stats.educationLevel * 0.2 +
        this.nation.stats.healthcareQuality * 0.3 +
        this.nation.stats.environmentalQuality * 0.1
      );

      // 新しい幸福度を計算
      const newHappiness = (
        incomeHappiness * 0.3 +
        unemploymentImpact * 0.2 +
        policyImpact * 0.2 +
        servicesImpact * 0.3
      );

      // 徐々に変化（急激な変化を防ぐ）
      citizen.happiness += (newHappiness - citizen.happiness) * 0.01;
      citizen.happiness = Math.max(0, Math.min(100, citizen.happiness));

      totalHappiness += citizen.happiness;
    }

    // 国家全体の幸福度を更新
    this.nation.stats.happiness = totalHappiness / this.nation.citizens.length;
  }

  /**
   * 人口動態をシミュレート
   */
  private simulateDemographics(): void {
    // 年齢を更新（365日ごとに1歳増える）
    const shouldAge = this.nation['simulationState'].tick % 365 === 0;

    if (shouldAge) {
      for (const citizen of this.nation.citizens) {
        citizen.age++;

        // 職業変更のチェック
        if (citizen.age === 22 && citizen.occupation === Occupation.STUDENT) {
          citizen.occupation = this.determineOccupation(25);
          citizen.income = this.calculateIncome(citizen.occupation, citizen.age);
        }

        if (citizen.age === 65 && citizen.occupation !== Occupation.RETIRED) {
          citizen.occupation = Occupation.RETIRED;
          citizen.income = 25000;
        }
      }
    }

    // 人口増加率（年間1%）
    if (shouldAge) {
      const birthRate = 0.01;
      const populationGrowth = Math.round(this.nation.population * birthRate);
      this.nation.population += populationGrowth;

      console.log(`👶 人口が${populationGrowth}人増加しました`);
    }
  }

  /**
   * 市民の投票行動をシミュレート
   */
  simulateVoting(proposalId: string): void {
    // 投票率（幸福度と教育水準に依存）
    const turnoutRate = (
      this.nation.stats.happiness / 100 * 0.5 +
      this.nation.stats.educationLevel / 100 * 0.5
    );

    for (const citizen of this.nation.citizens) {
      if (Math.random() < turnoutRate) {
        // 投票行動（政治的傾向と幸福度に基づく）
        const voteYes = this.determineVote(citizen);
        
        // ここで実際に投票
        // this.nation.governanceEngine.vote(proposalId, citizen.id, voteYes);
      }
    }
  }

  /**
   * 市民の投票を決定
   */
  private determineVote(citizen: Citizen): boolean {
    // 幸福度が高いほど現状維持（政府支持）
    const happinessFactor = citizen.happiness / 100;
    
    // 政治的傾向による影響
    const politicalFactor = this.getPoliticalFactor(citizen.politicalLeaning);
    
    // 特性による影響
    const traitFactor = this.getTraitFactor(citizen.traits);

    const supportProbability = (
      happinessFactor * 0.5 +
      politicalFactor * 0.3 +
      traitFactor * 0.2
    );

    return Math.random() < supportProbability;
  }

  /**
   * 政治的傾向係数
   */
  private getPoliticalFactor(leaning: PoliticalLeaning): number {
    const factors: Record<PoliticalLeaning, number> = {
      [PoliticalLeaning.FAR_LEFT]: 0.3,
      [PoliticalLeaning.LEFT]: 0.4,
      [PoliticalLeaning.CENTER_LEFT]: 0.45,
      [PoliticalLeaning.CENTER]: 0.5,
      [PoliticalLeaning.CENTER_RIGHT]: 0.55,
      [PoliticalLeaning.RIGHT]: 0.6,
      [PoliticalLeaning.FAR_RIGHT]: 0.7,
    };

    return factors[leaning];
  }

  /**
   * 特性係数
   */
  private getTraitFactor(traits: CitizenTrait[]): number {
    let factor = 0.5;

    for (const trait of traits) {
      switch (trait) {
        case CitizenTrait.PATRIOTIC:
          factor += 0.2;
          break;
        case CitizenTrait.REBELLIOUS:
          factor -= 0.2;
          break;
        case CitizenTrait.PRAGMATIC:
          factor += 0.1;
          break;
        case CitizenTrait.IDEALIST:
          factor -= 0.1;
          break;
      }
    }

    return Math.max(0, Math.min(1, factor));
  }
}
