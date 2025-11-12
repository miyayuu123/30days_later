# 30days later – フロント先行デモ開発プラン

> 目的：Phase0 から常に「動く・美しい」状態を維持しつつ、時間に応じて裏側を差し替え / 拡張できる開発フローを定義する。

---

## 1. デモのコア原則

1. **Phase 毎にデモ可能**  
   - 各 Phase 完了時点でそのまま動画撮影できる UI 状態を保証。  
   - データソースはダミー → ローカル JSON → API → Sora 実機の順で段階的に差し替える。
2. **視覚体験を最優先**  
   - Positive / Negative 2 枚の動画カード、Routine パネル、Google 連携バッジを最初に作り込み。  
   - カードデザイン・マイクロインタラクションは Figma ラフ → Tailwind/Framer Motion 実装の流れ。
3. **未来更新フローを常に見せる**  
   - Routine 入力 → ステータス表示 → 動画差し替えを Phase0 からモックで表現。  
   - 演出（トースト・プログレス・光の変化）を先に作り、裏側は後から接続。

---

## 2. 画面体験ラフ

```
┌───────────────────────────────────────────────┐
│ 左: Positive Future            右: Negative Future │
│ [Video loop + overlay chips (score / next event)] │
├───────────────────────────────────────────────┤
│ Routine Stack (checklist + CTA) | Google Sync Panel │
│ Progress bars / badges / timeline| Upcoming events   │
└───────────────────────────────────────────────┘
```

- Positive カード：暖色グラデ + 光粒子。Negative カード：寒色 + ノイズフィルタ。  
- Routine パネルには “連続達成日数” “未来好転率” を擬似値で表示しモチベを演出。  
- Google パネルは “Connected to Google” バッジ、30 日後イベントカードをカルーセル表示。

---

## 3. 技術スタック（フロント主導）

| レイヤ | 役割 | 選定理由 |
| --- | --- | --- |
| `apps/frontend` | Next.js (App Router) + Tailwind + Framer Motion + Zustand | フロント単体でリッチに見せつつ、API 差し替えが容易 |
| `apps/backend` | Fastify + tRPC or REST + Prisma (Supabase Postgres) | Supabase の DB/Storage を直接叩く |
| `workers` | BullMQ (Redis) | Routine 更新 → Sora 生成を非同期化 |
| `storage` | Supabase (Postgres + Storage) | ルーティン/動画メタの永続化と動画ファイル保管 |
| `docs/prompts` | Sora プロンプト管理 | エンジニアが即参照・編集できる |

---

## 4. ディレクトリ設計（Phase0 から稼働）

```
30days_later/
├── apps/
│   ├── frontend/            # Next: src/app/(routes)/demo
│   └── backend/             # Fastify + tRPC, Phase2で本実装
├── packages/
│   ├── ui/                  # VideoCard, RoutinePanel 等共通化
│   └── config/              # eslint, tailwind, tsconfig
├── docs/
│   ├── prompts/
│   ├── data_samples/        # Phaseごとに更新するJSON
│   └── 30days_later_development_plan.md
├── scripts/
│   ├── mock_server.ts       # Phase1で利用するモックAPI
│   └── trigger_generation.ts
└── package.json             # Turborepo
```

---

## 5. Phase ごとの到達イメージ

### Phase 0 – Visual Mock LIVE（~1 日）
**目的**：裏が静的でも良いので、完成形 UI をそのまま走らせる。  
**成果物**：
- Next.js ページに動画 2 枚 + Routine/Google パネルを実装。動画は `public/videos/*.mp4` をループ。  
- Zustand で Routine チェック → “未来再計算中” トースト → 5 秒後に別動画へフェード。  
- デザインガイド（カラートークン/余白/フォント）とコンポーネント一覧を `docs/ui_showcase.md` にまとめる。

### Phase 1 – Mock API 接続（~1 日）
**目的**：UI を維持したまま、データ取得元をローカル JSON API に置き換え。  
**成果物**：
- `scripts/mock_server.ts` で JSON (`docs/data_samples/*.json`) を返すエンドポイントを提供。  
- フロントは SWR で `GET /future/current`, `GET /integrations/calendar` を叩き、ローディング/エラー演出を追加。  
- Routine POST は API へ送り、レスポンス後にタイマーで動画差し替え。  
- Phase0 の UI 品質を保ちつつ、バックエンド差し替え準備完了。

### Phase 2 – Backend + Supabase Persistence（~1.5 日）
**目的**：Mock API を Fastify + Prisma + Supabase にリプレイスし、実データを保持。  
**成果物**：
- Supabase Postgres に `RoutineDefinition`, `RoutineLog`, `FutureVideo` テーブルを作成し Prisma で接続。  
- `POST /routines/log` が Supabase へ保存 + BullMQ `future.regenerate` enqueue（Sora 呼び出しはまだ）。  
- バックエンドが最新動画 URL を返し、フロントは 5 秒ポーリングで差分を検出。  
- `scripts/seed_routines.ts` は Supabase サービスロールキーで初期データ投入、`npm run demo:reset` でテーブル truncate → seed → ダミー動画登録。

### Phase 3 – Sora ジョブ接続（~1.5 日）
**目的**：キューから Sora v2 API を叩き、Supabase Storage に動画を置いて差し替えを自動化。  
**成果物**：
- Worker で Routine スコア + Google イベント（まだモック JSON）を元に Prompt を組み立て。  
- Sora API で生成した動画を Supabase Storage に保存し、`FutureVideo` の `videoUrl` を更新。  
- フロントは動画差し替え時にライトエフェクト / コピーを強化し、「未来が書き換わった」感を出す。  
- `scripts/trigger_generation.ts` で CLI から再生成を実行し、デモ直前の仕込みを容易化。

### Phase 4 – Polish & Automation（~0.5 日）
**目的**：デモの滑らかさと信頼感を最大化。  
**成果物**：
- ループ動画を Seamless 再生（`onEnded` で再スタート + CSS フェード）。  
- BullMQ スケジューラで 1 日 2 回の自動再生成を設定。  
- README に Phase0→4 の進め方 / 撮影 Tips / プロンプト差し替え手順を追記。

---

## 6. コンポーネント & 状態設計

- `VideoCard`：動画 URL、スコアタグ、イベント Chips を props 化。Framer Motion で差し替えをフェード演出。  
- `RoutinePanel`：チェックリスト（最大 4 件）+ CTA。送信時にステップモーダルを出し UX を盛り上げる。  
- `GooglePanel`：イベントカード + Gmail 要約をカルーセル表示。Phase 切替でも props は固定。  
- `useFutureStore`：動画 URL、更新ステータス、Routine 入力値、未来スコアを一元管理し、Phase 差替え時も安定。

---

## 7. データ & ワーカー仕様（Phase2 以降）

### モデル
- `RoutineDefinition(id, title, weight, positivePromptFragment, negativePromptFragment)`
- `RoutineLog(id, userId, routineId, date, status)`
- `FutureVideo(id, type[positive|negative], videoUrl, generatedAt, summary, sourceEvents)`

### スコアリング
- 過去 7 日の達成率を `score = Σ(weight * completion) / Σ weight` で算出。  
- Positive 動画は score ≥ 0.6 で明るい演出、Negative は score ≤ 0.4 で暗い演出。  
- PromptBuilder が Routine / Google イベント断片を結合して Sora に送信。

### ワーカー
1. Routine POST → BullMQ に `future.regenerate` enqueue。  
2. Worker が最新ログ + Google モックデータを読み込み Prompt を組み立て。  
3. Sora API で動画生成 → Supabase Storage にアップロードし、`FutureVideo` を更新。  
4. フロントは 5 秒ごとの `GET /future/current` ポーリングで差分を検知し、VideoCard を差し替える。

---

## 8. ロール別タスク

1. **Frontend（先行）**  
   - Phase0: UI / アニメーション / 状態設計。  
   - Phase1: API クライアント整備、Mock API との接続。  
   - Phase2+: SSE/ポーリング導入、Sora 完了時の演出強化。
2. **Backend**  
   - Phase1: mock_server 提供と JSON 更新サポート。  
   - Phase2: Fastify + Prisma (Supabase) 実装、Routine & Future API 提供、Supabase Edge Function で簡易 webhook を用意しても良い。  
   - Phase3: Worker + Sora API 統合、Supabase Storage 管理。
3. **Ops / スクリプト**  
   - Phase1: `scripts/mock_server.ts` と `docs/data_samples/*.json` 管理。  
   - Phase2: `npm run demo:reset`, `seed_routines.ts` 整備（Supabase サービスキー利用）。  
   - Phase3: `trigger_generation.ts`, Sora キー + Supabase Storage 署名 URL 管理、動画キャッシュ戦略。

---

## 9. デモ進行テンプレ

1. 画面を開くと Positive/Negative が既に動作。  
2. Routine をオン → “未来を再計算中…” と光のアニメを表示。  
3. ステータスバーが進む間に Google パネルで 30 日後イベントを紹介。  
4. 数秒後に Positive 動画が差し替わり、Negative も別ループで流れ続ける。  
5. Phase3 以降は “今の動画は Routine と予定を解析して Sora が生成している” と説明。

---

## 10. 制約・TODO

- Phase0〜1 はユーザー ID 固定 / 認証なし。Phase3 で Google OAuth を検討。  
- Sora 生成時間対策として、デモ直前に複数クリップをキャッシュし、失敗時はフォールバック動画を即再生。  
- `docs/CHANGELOG.md` で Phase 毎の更新を記録し、常に最新手順を共有。  
- デモ録画前に `npm run demo:reset` → `scripts/trigger_generation.ts` → UI 確認の順で準備。

---

本ドキュメントはフェーズ進捗に合わせて更新すること。Phase 完了時は UI キャプチャ・主要設定値を貼り付け、次フェーズの TODO を追記する。
