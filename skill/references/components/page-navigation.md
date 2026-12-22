# ページナビゲーション

## Overview
分割された一覧や連続ページ間を移動する。

## Status
DADS掲載（掲載は一律の推奨を意味しない）。

## When to use
- 分割された一覧や連続ページ間を移動する必要があるとき。

## When not to use
- 小規模一覧への不要な分割場合は再検討。

## Decision criteria
- 総件数や現在位置、検索状態を保持できるか。
- UIを追加しない案と比べて、利用者の目的達成に利点があるか。

## Alternatives
- [list](list.md)
- [table-control](table-control.md)

## Accessibility
- 現在ページ、前後の名前、移動後の焦点を確認する。
- [横断基準](../a11y/index.md)を必要に応じて参照。

## References
- 出典：デジタル庁デザインシステムウェブサイト（[対象コンポーネント](https://design.digital.go.jp/dads/components/page-navigation/)）
- 上記をもとにgo-toが編集・加工して作成した判断資料。公式文書の転載ではない。
- [用途別比較](../patterns/navigation.md)

選定条件・代替案・確認事項はgo-toの実務上の整理。DADSの公式推奨・適合要件と同一視しない。公式の扱いは原文を確認する。
