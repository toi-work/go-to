# ステップナビゲーション

## Overview
複数段階の現在位置や移動を示す。

## Status
DADS掲載（掲載は一律の推奨を意味しない）。

## When to use
- 複数段階の現在位置や移動を示す必要があるとき。

## When not to use
- 単一画面や処理待ち時間の表示場合は再検討。

## Decision criteria
- 段階は安定しているか、戻れるか。
- UIを追加しない案と比べて、利用者の目的達成に利点があるか。

## Alternatives
- [progress-indicator](progress-indicator.md)
- [page-navigation](page-navigation.md)

## Accessibility
- 現在の段階と完了状態、移動可否を確認する。
- [横断基準](../a11y/index.md)を必要に応じて参照。

## References
- 出典：デジタル庁デザインシステムウェブサイト（[対象コンポーネント](https://design.digital.go.jp/dads/components/step-navigation/)）
- 上記をもとにgo-toが編集・加工して作成した判断資料。公式文書の転載ではない。
- [用途別比較](../patterns/navigation.md)

選定条件・代替案・確認事項はgo-toの実務上の整理。DADSの公式推奨・適合要件と同一視しない。公式の扱いは原文を確認する。
