/**
 * NationForge - Economy Engine
 * 経済システムエンジン
 */

import { Nation } from './Nation';

export class EconomyEngine {
  private nation: Nation;

  constructor(nation: Nation) {
    this.nation = nation;
  }

  /**
   * 経済を更新（1日ごと）
   */
  update(): void {
    this.calculateGDP();
    this.calculateInflation();
    this.calculateUnemployment();
    this.calculateTaxRevenue();
    this.updateNationalDebt();
  }

  /**
   * GDP計算
   */
  private calculateGDP(): void {
    const dailyGrowth = this.nation.economy.gdpGrowthRate / 365;
    
    // 政策による影響
    let policyModifier = 1.0;
    for (const policy of this.nation.policies) {
      const economicEffects = policy.effects.filter(e => 
        e.target.startsWith('economy.gdp')
      );
      for (const effect of economicEffects) {
        if (effect.type === 'percentage') {
          policyModifier *= (1 + effect.modifier / 365);
        }
      }
    }

    // 市民の幸福度による影響
    const happinessModifier = 0.5 + (this.nation.stats.happiness / 200);
    
    // GDP更新
    this.nation.economy.gdp *= (1 + dailyGrowth * policyModifier * happinessModifier);
    this.nation.economy.gdpPerCapita = this.nation.economy.gdp / this.nation.population;
  }

  /**
   * インフレ率計算
   */
  private calculateInflation(): void {
    // 基本インフレ率
    let inflation = 0.02;
    
    // GDP成長率による影響
    inflation += (this.nation.economy.gdpGrowthRate - 0.02) * 0.5;
    
    // 失業率による影響（フィリップス曲線）
    inflation -= (this.nation.economy.unemployment - 0.05) * 0.3;
    
    // 範囲制限
    this.nation.economy.inflation = Math.max(-0.05, Math.min(0.20, inflation));
  }

  /**
   * 失業率計算
   */
  private calculateUnemployment(): void {
    // GDP成長による影響
    const growthImpact = (this.nation.economy.gdpGrowthRate - 0.02) * -0.5;
    
    // 教育水準による影響
    const educationImpact = (this.nation.stats.educationLevel - 60) * -0.001;
    
    this.nation.economy.unemployment += (growthImpact + educationImpact) / 365;
    
    // 範囲制限
    this.nation.economy.unemployment = Math.max(0.01, Math.min(0.30, this.nation.economy.unemployment));
  }

  /**
   * 税収計算
   */
  private calculateTaxRevenue(): void {
    // 簡易的な税収計算（GDPの30%を想定）
    const dailyRevenue = (this.nation.economy.gdp * 0.3) / 365;
    this.nation.economy.taxRevenue += dailyRevenue;
  }

  /**
   * 国家債務更新
   */
  private updateNationalDebt(): void {
    const dailyExpense = this.nation.economy.budget.total / 365;
    const dailyRevenue = (this.nation.economy.gdp * 0.3) / 365;
    
    const deficit = dailyExpense - dailyRevenue;
    
    if (deficit > 0) {
      this.nation.economy.nationalDebt += deficit;
    } else {
      // 黒字の場合は債務返済
      this.nation.economy.nationalDebt = Math.max(
        0, 
        this.nation.economy.nationalDebt + deficit
      );
    }
  }

  /**
   * ジニ係数計算（所得不平等）
   */
  calculateGiniCoefficient(): number {
    if (this.nation.citizens.length === 0) return 0.35;
    
    const incomes = this.nation.citizens
      .map(c => c.income)
      .sort((a, b) => a - b);
    
    const n = incomes.length;
    let sum1 = 0;
    let sum2 = 0;
    
    for (let i = 0; i < n; i++) {
      sum1 += (i + 1) * incomes[i];
      sum2 += incomes[i];
    }
    
    const gini = (2 * sum1) / (n * sum2) - (n + 1) / n;
    
    this.nation.economy.giniCoefficient = gini;
    return gini;
  }
}
