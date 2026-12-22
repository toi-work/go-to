# スクロールトップボタン

## Overview
ページ先頭への補助移動（DADS非推奨）。

## Status
DADSで非推奨（2026-09-09更新）。

## When to use
- ページ先頭への補助移動（DADS非推奨）必要があるとき。

## When not to use
- 固定配置による遮蔽や慣習的設置場合は再検討。

## Decision criteria
- 先頭に戻る目的は何か、目次で代替できるか。
- UIを追加しない案と比べて、利用者の目的達成に利点があるか。

## Alternatives
- [toc](toc.md)
- [heading](heading.md)

## Accessibility
- 拡大時の遮蔽、フォーカス順序を確認する。
- [横断基準](../a11y/index.md)を必要に応じて参照。

DADSの非推奨理由は固定UIの遮蔽、DOM末尾配置でのアクセス困難、ブラウザ標準操作による代替。Webでの判断でありWCAG違反と同義ではない。

## References
- 出典：デジタル庁デザインシステムウェブサイト（[対象コンポーネント](https://design.digital.go.jp/dads/components/scroll-top-button/)）
- 上記をもとにgo-toが編集・加工して作成した判断資料。公式文書の転載ではない。
- [用途別比較](../patterns/navigation.md)

選定条件・代替案・確認事項はgo-toの実務上の整理。DADSの公式推奨・適合要件と同一視しない。公式の扱いは原文を確認する。
