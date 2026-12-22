# モーダルダイアログ

## Overview
背景操作を中断して重要な判断や短い作業を求める。

## Status
DADS掲載（掲載は一律の推奨を意味しない）。

## When to use
- 背景操作を中断して重要な判断や短い作業を求める必要があるとき。

## When not to use
- 一般的な補足や長い作業、頻繁な割り込み場合は再検討。

## Decision criteria
- 中断が必要か、取消や復帰は可能か。
- UIを追加しない案と比べて、利用者の目的達成に利点があるか。

## Alternatives
- [drawer](drawer.md)
- [disclosure](disclosure.md)
- [notice-block](notice-block.md)

## Accessibility
- 名前、フォーカス制御、閉じる手段を確認する。
- [横断基準](../a11y/index.md)を必要に応じて参照。

## References
- 出典：デジタル庁デザインシステムウェブサイト（[対象コンポーネント](https://design.digital.go.jp/dads/components/modal-dialog/)）
- 上記をもとにgo-toが編集・加工して作成した判断資料。公式文書の転載ではない。
- [用途別比較](../patterns/disclosure.md)

選定条件・代替案・確認事項はgo-toの実務上の整理。DADSの公式推奨・適合要件と同一視しない。公式の扱いは原文を確認する。
