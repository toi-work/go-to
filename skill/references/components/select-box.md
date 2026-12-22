# セレクトボックス

## Overview
有限で標準化が必要な候補から単一選択。

## Status
DADS掲載（掲載は一律の推奨を意味しない）。

## When to use
- 表記の統一が必要な有限の候補から一つを選ぶとき。

## When not to use
- 少数候補の比較、既知の値の入力、探索が難しい長大な候補では別手段も検討。

## Decision criteria
- 選択式自体が必要か、候補を隠す利益はあるか。
- UIを追加しない案と比べて、利用者の目的達成に利点があるか。

## Alternatives
- [radio-button](radio-button.md)
- [combobox](combobox.md)
- [input-text](input-text.md)

## Accessibility
- ラベル、初期値、キーボードとネイティブ操作を確認する。
- [横断基準](../a11y/index.md)を必要に応じて参照。

## UXの判断基準（go-to）
- そのデータを取得する目的は何か。必須にする必要があるか。
- 候補を閉じることで得られる画面上の余裕と、探索・比較・訂正にかかる負担を比較する。
- 利用者が答えを知っている場合は直接入力も比較する。候補の網羅性や入力値の検証も考える。
- 初期値を回答済みと誤認しないか、該当する候補がない場合にも正確に回答できるか確認する。
- 候補数だけでは決めない。選択頻度、文字量、端末、データの標準化の必要性を考慮する。

関連：[選択パターン](../patterns/selection.md)、[操作負荷](../ux/interaction-cost.md)、[初期値](../ux/default-effect.md)

## References
- 出典：デジタル庁デザインシステムウェブサイト（[対象コンポーネント](https://design.digital.go.jp/dads/components/select/)）
- 上記をもとにgo-toが編集・加工して作成した判断資料。公式文書の転載ではない。
- [用途別比較](../patterns/selection.md)

選定条件・代替案・確認事項はgo-toの実務上の整理。DADSの公式推奨・適合要件と同一視しない。公式の扱いは原文を確認する。
