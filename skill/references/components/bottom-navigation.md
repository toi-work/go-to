# ボトムナビゲーション

## Overview
画面下部の主要移動先（DADS非推奨）。

## Status
DADSで非推奨（2026-09-09更新）。

## When to use
- 画面下部の主要移動先（DADS非推奨）必要があるとき。

## When not to use
- Webでの固定配置とブラウザ操作競合場合は再検討。

## Decision criteria
- 上部メニューで代替できるか。
- UIを追加しない案と比べて、利用者の目的達成に利点があるか。

## Alternatives
- [horizontal-menu](horizontal-menu.md)
- [mobile-menu](mobile-menu.md)

## Accessibility
- ジェスチャー競合、フォーカス順序、遮蔽を確認する。
- [横断基準](../a11y/index.md)を必要に応じて参照。

DADSは上部の水平メニュー、狭幅ではモバイルメニューを代替として案内。ネイティブアプリ一般に拡張しない。

## References
- 出典：デジタル庁デザインシステムウェブサイト（[対象コンポーネント](https://design.digital.go.jp/dads/components/bottom-navigation/)）
- 上記をもとにgo-toが編集・加工して作成した判断資料。公式文書の転載ではない。
- [用途別比較](../patterns/navigation.md)

選定条件・代替案・確認事項はgo-toの実務上の整理。DADSの公式推奨・適合要件と同一視しない。公式の扱いは原文を確認する。
