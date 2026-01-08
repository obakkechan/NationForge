# NationForge Core Engine

## 概要

NationForgeのコアエンジンは、国家シミュレーションの中心となるロジックを提供します。

## モジュール構成

### 1. Governance（統治システム）
- 政治体制の実装
- 投票メカニズム
- 政策実行エンジン

### 2. Economy（経済システム）
- GDP計算
- 税制
- 国家予算
- 貿易システム

### 3. Citizens（市民システム）
- AIエージェント
- 幸福度シミュレーション
- 投票行動モデル

### 4. Diplomacy（外交システム）
- 国家間関係
- 同盟・条約
- 紛争解決

## API使用例

```typescript
import { Nation, GovernmentType, EconomicPolicy } from 'nationforge';

// 新しい国を作成
const myNation = new Nation({
  name: "ユートピア",
  governmentType: GovernmentType.DEMOCRACY,
  population: 1000000,
  initialGDP: 50000000000
});

// 政策を実施
myNation.implementPolicy(new EconomicPolicy({
  type: "taxation",
  incomeTaxRate: 0.25,
  corporateTaxRate: 0.20
}));

// シミュレーションを実行
myNation.simulate(365); // 1年間シミュレート

// 結果を取得
console.log(myNation.getStats());
```

## 詳細ドキュメント

各モジュールの詳細は以下を参照してください：

- [Governance Module](./governance.md)
- [Economy Module](./economy.md)
- [Citizens Module](./citizens.md)
- [Diplomacy Module](./diplomacy.md)
