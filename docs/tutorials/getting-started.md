# 🎮 NationForge Example: Creating Your First Nation

このガイドでは、NationForgeを使って最初の国を作成する方法を学びます。

## 基本的な国の作成

```typescript
import { Nation, GovernmentType } from 'nationforge';

// 新しい国を作成
const myNation = new Nation({
  name: 'ニューホープ共和国',
  governmentType: GovernmentType.DEMOCRACY,
  population: 10000000,      // 1000万人
  initialGDP: 500000000000,  // 5000億ドル
});

console.log(`${myNation.name} が建国されました！`);
```

## 政策の実施

```typescript
import { PolicyCategory } from 'nationforge';

// 教育政策
myNation.implementPolicy({
  id: 'education_boost',
  name: '教育革命',
  category: PolicyCategory.EDUCATION,
  description: '教育システムの全面的な改革を行います',
  effects: [
    {
      target: 'stats.educationLevel',
      modifier: 0.5,  // 50%増加
      type: 'percentage',
    },
  ],
  cost: 20000000000,  // 200億ドル
});

// 医療政策
myNation.implementPolicy({
  id: 'universal_healthcare',
  name: 'ユニバーサル・ヘルスケア',
  category: PolicyCategory.HEALTHCARE,
  description: '全国民に無料の医療を提供します',
  effects: [
    {
      target: 'stats.healthcareQuality',
      modifier: 0.4,
      type: 'percentage',
    },
    {
      target: 'stats.happiness',
      modifier: 15,
      type: 'absolute',
    },
  ],
  cost: 30000000000,
});

// 環境政策
myNation.implementPolicy({
  id: 'green_energy',
  name: 'グリーンエネルギー転換',
  category: PolicyCategory.ENVIRONMENT,
  description: '再生可能エネルギーへの完全移行',
  effects: [
    {
      target: 'stats.environmentalQuality',
      modifier: 0.6,
      type: 'percentage',
    },
    {
      target: 'economy.gdp',
      modifier: 0.1,
      type: 'percentage',
    },
  ],
  cost: 50000000000,
});
```

## シミュレーションの実行

```typescript
// 1年間（365日）シミュレート
myNation.simulate(365);

// 結果を確認
const stats = myNation.getStats();
console.log('経済指標:', stats.economy);
console.log('社会指標:', stats.stats);
```

## より高度な例

### カスタム投票システム

```typescript
import { VotingMethod } from 'nationforge';

const nation = new Nation({
  name: '進歩的民主国家',
  governmentType: GovernmentType.DEMOCRACY,
  population: 5000000,
  initialGDP: 250000000000,
  votingMethod: VotingMethod.QUADRATIC, // 二次投票
});
```

### イベントハンドリング

```typescript
// カスタムイベントリスナー
nation.on('event', (event) => {
  console.log(`イベント発生: ${event.title}`);
  console.log(`説明: ${event.description}`);
  
  // イベントに応じた対応
  if (event.type === EventType.ECONOMIC_CRISIS) {
    console.log('緊急経済対策を実施します！');
    // 対策を実施...
  }
});
```

### 複数の国の比較

```typescript
const nations = [
  new Nation({
    name: '民主国家A',
    governmentType: GovernmentType.DEMOCRACY,
    population: 10000000,
    initialGDP: 500000000000,
  }),
  new Nation({
    name: '君主国B',
    governmentType: GovernmentType.MONARCHY,
    population: 8000000,
    initialGDP: 400000000000,
  }),
  new Nation({
    name: 'テクノクラシーC',
    governmentType: GovernmentType.TECHNOCRACY,
    population: 12000000,
    initialGDP: 600000000000,
  }),
];

// 全ての国を同時にシミュレート
for (const nation of nations) {
  nation.simulate(365);
}

// 結果を比較
nations.forEach(nation => {
  console.log(`\n${nation.name}:`);
  console.log(`GDP成長率: ${nation.economy.gdpGrowthRate * 100}%`);
  console.log(`市民幸福度: ${nation.stats.happiness}/100`);
});
```

## データの保存と読み込み

```typescript
// 国のデータを保存
const savedData = JSON.stringify(myNation);
fs.writeFileSync('my-nation.json', savedData);

// データを読み込み
const loadedData = JSON.parse(fs.readFileSync('my-nation.json', 'utf-8'));
const restoredNation = Nation.fromJSON(loadedData);
```

## Tips & Tricks

### 1. バランスの取れた政策

```typescript
// 経済と社会のバランス
myNation.implementPolicy({
  id: 'balanced_growth',
  name: 'バランス成長戦略',
  category: PolicyCategory.ECONOMIC,
  description: '経済成長と社会福祉のバランスを取ります',
  effects: [
    { target: 'economy.gdpGrowthRate', modifier: 0.02, type: 'absolute' },
    { target: 'stats.happiness', modifier: 5, type: 'absolute' },
    { target: 'economy.giniCoefficient', modifier: -0.05, type: 'absolute' },
  ],
  cost: 15000000000,
});
```

### 2. 市民の幸福度を最大化

```typescript
// 幸福度に影響する要因
// - 所得水準
// - 失業率
// - 教育水準
// - 医療品質
// - 環境品質
// - 自由度

// これらを総合的に改善する政策を実施
```

### 3. 経済危機への対応

```typescript
// 経済が悪化した場合の対策
if (myNation.economy.gdpGrowthRate < 0) {
  myNation.implementPolicy({
    id: 'stimulus_package',
    name: '景気刺激策',
    category: PolicyCategory.ECONOMIC,
    description: '大規模な財政出動により経済を刺激',
    effects: [
      { target: 'economy.gdp', modifier: 0.05, type: 'percentage' },
      { target: 'economy.unemployment', modifier: -0.02, type: 'absolute' },
    ],
    cost: 100000000000,
  });
}
```

## 次のステップ

- [API リファレンス](../api/README.md)を読む
- [アーキテクチャガイド](../architecture/README.md)で内部構造を学ぶ
- [コントリビューション](../../CONTRIBUTING.md)して、機能を追加する

---

**楽しい国作りを！** 🏛️🎉
