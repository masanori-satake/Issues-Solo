# Issues-Solo ストア掲載文正本（Microsoft Edge Add-ons）

> READMEと `_locales` から起こしたもので、2026-12-09 にストア側の現行文と照合済みです。
> 短い説明の差異は意図したシリーズ標準化によるもので、この正本が正です。
> 詳細説明は README からの転記で、ストア現行文にある誤解防止文が正本には無いなど、ストア現行文とは異なります。詳細説明はそのまま提出できる文ではないため、提出時はストア現行文を基に差分を確認してから反映してください。
> Edge 版では、README 転記に残っていた Chrome 向けのインストール案内を Edge 向けに修正済みです。

## 基本情報

- ストア: Microsoft Edge Add-ons
- カテゴリ: Productivity（提出時に確定）

## 名前

- English: Issues-Solo - Jira Issue History & Recently Viewed
- 日本語: Issues-Solo - Jira閲覧履歴・最近見たIssueをサイドパネルで管理

## 短い説明（_locales と一致）

English:

```text
Recently viewed Jira issues, auto-saved in the side panel. Reopen in one click, organized by project/host. Fully local.
```

日本語:

```text
開いたJira Issueを閲覧履歴として自動で保存。サイドパネルからすぐに開き直せます。プロジェクト別に整理でき、データは完全ローカルです。
```

## 詳細説明（READMEから起こしたもの）

<!-- markdownlint-disable-next-line MD025 -->
# Issues-Solo - Jira Issues Side Panel Viewer

> **View and manage assigned Jira Issues instantly in the Microsoft Edge side panel with zero context switching for maximum developer velocity.**

## 💡 Overview & Problem Solved

Managing multiple Jira tabs during software development often leads to tab overload, lost context, and wasted time searching for recently viewed issues.

**Issues-Solo** is a privacy-first browser extension designed for developers. Operating directly within the Microsoft Edge `side-panel`, it automatically captures your browsing history for Jira tickets, allowing you to instantly reopen, filter, and organize your `jira-issues` without interrupting your workflow.

## ✨ Key Features

- **Automatic Jira History Tracking**: Effortlessly records viewed Jira issue keys and titles from registered Cloud and self-hosted Jira instances.
- **Side Panel Integration**: Access your active tasks and recently opened `jira-issues` at any time directly from the Microsoft Edge `side-panel`.
- **Flexible Sorting & Organization**: Group and sort issues by last accessed time, issue key, priority, or status.
- **Multi-Host & Custom Project Support**: Track issues across multiple Jira hosts and customize project color tags.
- **Import & Export**: Backup and transfer history and settings data via clean NDJSON/JSON format.

## 🔒 Privacy & Security

- **100% Local Execution**: All issue details and browsing history are stored exclusively in your browser's IndexedDB. Zero external servers, zero telemetry, and zero network tracking.
- **Pure Vanilla JS (Zero Dependencies)**: Built entirely with standard Web APIs without external third-party libraries, eliminating supply chain security risks and EOL issues.
- **Zero User Data Collection**: We do not collect, transmit, or monetize any user data.

## 🚀 Installation & Usage

### 🛠️ Developer Mode Setup

1. Download or clone this repository.
1. Open Microsoft Edge and navigate to `edge://extensions`.
1. Enable **Developer mode** in the top-right corner.
1. Click **Load unpacked** and select the `projects/app` directory.
1. Open the Microsoft Edge side panel, select **Issues-Solo**, and pin it to your toolbar for quick access.

______________________________________________________________________

## 🇯🇵 日本語

### Issues-Solo - Jira Issueをサイドパネルで一括管理

JiraのIssueや閲覧履歴をタブを切り替えずにMicrosoft Edge のサイドパネルで素早く確認・管理。開発作業の手を止めずに、アサインされた課題や進捗を一目で把握できます。

### 💡 課題と解決策

複数のJiraタブを行き来する開発作業では、「どの課題を見ていたか」の文脈が見失われがちです。Issues-Soloは閲覧したJiraの課題を自動的にサイドパネルに記録し、ワンクリックで元の作業に復帰できるようにします。

### ✨ 主な機能

- **Jira閲覧履歴の自動追跡**: クラウド・オンプレミスのJira課題ページを閲覧するだけでキーとタイトルを自動保存。
- **サイドパネル常駐**: 作業の邪魔にならないサイドパネル上で、いつでも課題を確認可能。
- **ソート＆グループ化**: 最終アクセス日時・課題ID・優先度・ステータス別に並び替え可能。
- **完全ローカル保存**: IndexedDBにデータを保存し、外部サーバーへのデータ送信は一切行いません。

### 🛠️ インストール方法 (開発版Zip)

1. このリポジトリからソースコードをダウンロードまたはクローンします。
1. ブラウザで拡張機能管理ページを開きます（Microsoft Edge: `edge://extensions`）。
1. 「デベロッパー モード」をオンにします。
1. 「パッケージ化されていない拡張機能を読み込む」ボタンをクリックし、`projects/app` ディレクトリを選択します。
1. ツールバーの拡張機能アイコンをクリックし、Issues-Solo をピン留めして使用します。

### 📖 使用方法

1. **履歴の記録**: 普段通りJiraを使用するだけで、閲覧した課題が自動的にリスト化されます。
1. **サイドパネルの活用**: ブラウザ右側のサイドパネルから Issues-Solo を開くと、履歴の一覧が表示されます。
1. **作業の復元**: 履歴をクリックすると該当の課題ページに移動します。

### 🔒 プライバシーとセキュリティ

- **100% Local**: 収集したIssue情報と閲覧履歴はIndexedDBに保存し、外部サーバーへ送信しません。
- **トラッキングなし**: アクセス解析や広告、外部サービスへのデータ送信は一切行いません。
- **透明性**: Vanilla JS で記述されており、依存関係によるブラックボックスがありません。

### 📄 免責事項 (Disclaimer)

本ソフトウェアは個人開発によるオープンソースプロジェクトであり、無保証です。利用により生じたいかなる損害についても、開発者は一切の責任を負いません。自己責任でご利用ください。

______________________________________________________________________

## 📄 Disclaimer

This software is a personal open-source project and is provided "AS IS" without warranty of any kind. Use at your own risk, as per the MIT License.

## プライバシー関連の申告メモ

- データ収集: なし。設定とデータは端末内（chrome.storage.local）に保存し、開発者のサーバーへ送信しません。
- リモートコード: 使用しません。
- 権限: sidePanel, tabs, tabGroups, storage, scripting
- ホスト権限: https://*.atlassian.net/*, https://*/*

## 提出時チェック

- ストア側現行文との照合（2026-12-09 照合済み。提出時は詳細説明の差分を再確認）
- 短い説明と `_locales` の一致
- 申告内容と manifest 権限の一致
