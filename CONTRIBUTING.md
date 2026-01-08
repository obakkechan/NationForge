# Contributing to NationForge

まず、NationForgeへの貢献を検討していただきありがとうございます！🎉

## 貢献の方法

### 🐛 バグ報告

バグを見つけた場合は、以下の情報を含めてIssueを作成してください：

- **明確なタイトル**と説明
- **再現手順**
- **期待される動作**と**実際の動作**
- **環境情報**（OS、Node.jsバージョンなど）
- 可能であれば**スクリーンショット**

### 💡 機能提案

新機能のアイデアがある場合：

1. まず既存のIssueを検索して、同様の提案がないか確認
2. なければ新しいIssueを作成
3. 以下を含める：
   - 機能の説明
   - ユースケース
   - 可能な実装方法

### 🔧 コード貢献

#### 開発環境のセットアップ

```bash
# リポジトリをフォーク後、クローン
git clone https://github.com/yourusername/NationForge.git
cd NationForge

# 依存関係をインストール
npm install

# 開発サーバーを起動
npm run dev
```

#### ブランチ命名規則

- `feature/説明的な名前` - 新機能
- `fix/説明的な名前` - バグ修正
- `docs/説明的な名前` - ドキュメント
- `refactor/説明的な名前` - リファクタリング
- `test/説明的な名前` - テスト追加

#### コミットメッセージ

わかりやすいコミットメッセージを心がけてください：

```
type: 簡潔な説明

詳細な説明（必要に応じて）

Fixes #123
```

**Type:**
- `feat`: 新機能
- `fix`: バグ修正
- `docs`: ドキュメント
- `style`: コードスタイル
- `refactor`: リファクタリング
- `test`: テスト
- `chore`: その他

#### プルリクエスト

1. フィーチャーブランチを作成
2. 変更をコミット
3. テストを追加・実行
4. フォークにプッシュ
5. プルリクエストを作成

**プルリクエストのチェックリスト：**

- [ ] コードがlintを通過する (`npm run lint`)
- [ ] テストが通過する (`npm test`)
- [ ] ドキュメントを更新した
- [ ] コミットメッセージが明確
- [ ] 関連するIssueを参照している

### 📝 ドキュメント

ドキュメントの改善も大歓迎です！

- タイポの修正
- 説明の明確化
- 例の追加
- 翻訳

### 🎨 デザイン

UI/UXの改善提案も歓迎します：

- モックアップ
- ワイヤーフレーム
- デザインシステムの提案

## コーディング規約

### TypeScript

- **型安全性**: `any`は避け、適切な型を使用
- **命名**: camelCaseを使用
- **関数**: 単一責任の原則に従う
- **コメント**: 複雑なロジックには説明を追加

### スタイル

- Prettierの設定に従う
- ESLintの警告を解決する
- 一貫性のあるコードスタイル

## テスト

新機能には必ずテストを追加してください：

```typescript
describe('Nation', () => {
  it('should create a nation with initial values', () => {
    const nation = new Nation({
      name: 'Test Nation',
      governmentType: GovernmentType.DEMOCRACY,
      population: 1000000,
      initialGDP: 50000000000,
    });

    expect(nation.name).toBe('Test Nation');
    expect(nation.population).toBe(1000000);
  });
});
```

## コミュニティ

- **Discord**: 日常的な質問や議論
- **GitHub Discussions**: 長期的な議論や提案
- **Twitter**: 最新情報のシェア

## 行動規範

[CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md)を読んで、コミュニティの基準を理解してください。

## ライセンス

貢献することで、あなたの貢献がMITライセンスの下でライセンスされることに同意したことになります。

---

**再度、貢献していただきありがとうございます！** 🙏

質問がある場合は、Issueを作成するか、Discordで質問してください。
