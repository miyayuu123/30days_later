# 30 Days Later - Frontend

## Phase 0: Visual Mock LIVE

### 完成機能

✅ Next.js + TypeScript + Tailwind CSS のセットアップ
✅ Zustand による状態管理
✅ Framer Motion によるアニメーション
✅ VideoCard コンポーネント（Positive / Negative 動画表示）
✅ RoutinePanel コンポーネント（ルーティンチェックリスト）
✅ GooglePanel コンポーネント（Google 連携風表示）
✅ Toast 通知（未来再計算中の演出）

### 起動方法

```bash
# 依存関係のインストール
npm install

# 開発サーバーの起動
npm run dev
```

ブラウザで `http://localhost:3000` を開く

### 動作確認手順

1. ページを開くと Positive / Negative の 2 つの動画カードが表示される
2. 左下の「今日のルーティン」パネルでチェックボックスをクリック
3. 1つ以上チェックしたら「達成を送信」ボタンが有効になる
4. 送信すると「未来を再計算中...」トーストが表示される
5. 5秒後に動画が自動で差し替わる（Phase 0 ではダミー）
6. 右下の「Google 連携」パネルに今後のイベントが表示される

### 必要な準備

**動画ファイルの配置**

`public/videos/` に以下のファイルを配置してください：

- `positive-default.mp4`
- `positive-updated.mp4`
- `negative-default.mp4`
- `negative-updated.mp4`

詳細は `public/videos/README.md` を参照。

### Phase 0 の制約

- 動画は静的ファイル（ループ再生）
- ルーティン送信後の動画差し替えはタイマーベース
- Google 連携はモックデータ（[lib/store.ts](lib/store.ts:86) で定義）
- バックエンド API なし

### 次のステップ（Phase 1）

- Mock API サーバーの構築（`scripts/mock_server.ts`）
- SWR によるデータフェッチ
- ローディング / エラー状態の追加
