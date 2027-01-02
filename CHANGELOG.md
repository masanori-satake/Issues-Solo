# Changelog

## [1.3.13] - 2027-01-02

### English

- Updated the series list in the extension UI to use the renamed display names ActionsBoard-Duo and ServiceRoute-Duo (formerly ActionsBoard-Solo and ServiceRoute-Solo), including aria labels. Link targets are unchanged. No behaviour change; store submission will be bundled with the next release.

### 日本語

- 拡張機能内のシリーズ一覧で、改名後の表示名 ActionsBoard-Duo / ServiceRoute-Duo（旧 ActionsBoard-Solo / ServiceRoute-Solo）を使うよう更新しました（aria-label 含む）。リンク先は変更していません。動作の変更はなく、ストア提出は次回リリースに同梱します。

## [1.3.12] - 2026-12-09

### English

- Reconciled the store-listing source of truth under `store-listing/` with the live store text and recorded the result in its notes: the short-description differences are the intended series standardisation, while the detailed description is transcribed from the README and differs from the live text (for example, the live text's misunderstanding-prevention wording is not in the source of truth), so it is not submission-ready as-is. Also fixed Chrome-specific guidance left in the Edge listing. No behaviour change, and no store submission for this version.

### 日本語

- ストア掲載文の正本（`store-listing/`）をストア側の現行文と照合し、結果を注記に反映しました。短い説明の差異は意図したシリーズ標準化によるもので、詳細説明は README からの転記であり、ストア現行文にある誤解防止文が正本に無いなど現行文とは異なるため、そのまま提出できる文ではない旨を明記しました。あわせて Edge 版に残っていた Chrome 向け案内を Edge 向けに修正しました。動作の変更はなく、この版はストアへ提出しません。

## [1.3.11] - 2026-12-09

### English

- Expanded the Japanese README to a full translation with the same sections as the English text, and added a language switch. No behaviour change.

### 日本語

- README の日本語を、英語と同じ節構成の全文に拡張し、言語切替を追加しました。動作の変更はありません。

## [1.3.10] - 2026-12-08

### English

- Added the store-listing source of truth under `store-listing/` (Chrome / Edge). No behaviour change.

### 日本語

- ストア掲載文の正本を `store-listing/`（Chrome / Edge）に追加しました。動作の変更はありません。

## [1.3.9] - 2026-12-08

### English

- Replaced the browser's built-in alert dialogs with the extension's own dialog (the existing confirmation dialog shown with an OK button only).
- When no Jira site is registered yet, the empty side panel now explains the first step and offers a button that opens Settings.

### 日本語

- ブラウザ標準の警告ダイアログを、既存の確認ダイアログをOKボタンのみで表示する自前ダイアログに置き換えました。
- Jiraサイトが未登録のとき、空のサイドパネルに初回設定の案内と、設定を開くボタンを表示するようにしました。
