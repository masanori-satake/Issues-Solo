# Issues-Solo - Jira Issues Side Panel Viewer

[![version](https://img.shields.io/badge/version-1.3.12-blue)](projects/app/manifest.json)
[![Chrome Web Store](https://img.shields.io/chrome-web-store/v/cehkajdhieihmoghbneckifpkoafmbco?logo=google-chrome&logoColor=white&label=Chrome%20Web%20Store)](https://chromewebstore.google.com/detail/cehkajdhieihmoghbneckifpkoafmbco)
[![License](https://img.shields.io/badge/license-MIT-green)](LICENSE)
[![Privacy: 100% Local](https://img.shields.io/badge/Privacy-100%25%20Local-brightgreen)](https://masanori-satake.github.io/Issues-Solo/privacy.html)

<p align="center">
  <strong>Language / 言語:</strong> <a href="#english">English</a> | <a href="#japanese">日本語</a>
</p>

---

<a id="english"></a>

## English

> **View and manage assigned Jira Issues instantly in Chrome Side Panel with zero context switching for maximum developer velocity.**

## 💡 Overview & Problem Solved

Managing multiple Jira tabs during software development often leads to tab overload, lost context, and wasted time searching for recently viewed issues.

**Issues-Solo** is a privacy-first `chrome-extension` designed for developers. Operating directly within the Chrome `side-panel`, it automatically captures your browsing history for Jira tickets, allowing you to instantly reopen, filter, and organize your `jira-issues` without interrupting your workflow.

## ✨ Key Features

- **Automatic Jira History Tracking**: Effortlessly records viewed Jira issue keys and titles from registered Cloud and self-hosted Jira instances.
- **Side Panel Integration**: Access your active tasks and recently opened `jira-issues` at any time directly from the Chrome `side-panel`.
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
1. Open Chrome and navigate to `chrome://extensions`.
1. Enable **Developer mode** in the top-right corner.
1. Click **Load unpacked** and select the `projects/app` directory.
1. Open the Chrome Side Panel, select **Issues-Solo**, and pin it to your toolbar for quick access.

## 📄 Disclaimer

This software is a personal open-source project and is provided "AS IS" without warranty of any kind. The developer assumes no responsibility for any damage arising from its use. Use at your own risk.

## License

[MIT License](LICENSE)

---

<a id="japanese"></a>

## 日本語

### Issues-Solo - Jira Issueをサイドパネルで一括管理

JiraのIssueや閲覧履歴をタブを切り替えずにChromeサイドパネルで素早く確認・管理。開発作業の手を止めずに、アサインされた課題や進捗を一目で把握できます。

### 💡 課題と解決策

複数のJiraタブを行き来する開発作業では、「どの課題を見ていたか」の文脈が見失われがちです。Issues-Soloは閲覧したJiraの課題を自動的にサイドパネルに記録し、ワンクリックで元の作業に復帰できるようにします。

### ✨ 主な機能

- **Jira閲覧履歴の自動追跡**: クラウド・オンプレミスのJira課題ページを閲覧するだけでキーとタイトルを自動保存。
- **サイドパネル常駐**: 作業の邪魔にならないサイドパネル上で、いつでも課題を確認可能。
- **ソート＆グループ化**: 最終アクセス日時・課題ID・優先度・ステータス別に並び替え可能。
- **複数ホストとプロジェクト色分け**: 複数のJiraホストをまたいで課題を追跡でき、プロジェクトごとに色タグを付けられます。
- **インポートとエクスポート**: 履歴と設定を NDJSON/JSON 形式でバックアップしたり、移したりできます。

### 🛠️ インストール方法 (開発版Zip)

1. このリポジトリからソースコードをダウンロードまたはクローンします。
1. ブラウザで拡張機能管理ページを開きます（Chrome: `chrome://extensions`）。
1. 「デベロッパー モード」をオンにします。
1. 「パッケージ化されていない拡張機能を読み込む」ボタンをクリックし、`projects/app` ディレクトリを選択します。
1. ツールバーの拡張機能アイコンをクリックし、Issues-Solo をピン留めして使用します。

### 📖 使用方法

1. **履歴の記録**: 普段通りJiraを使用するだけで、閲覧した課題が自動的にリスト化されます。
1. **サイドパネルの活用**: ブラウザ右側のサイドパネルから Issues-Solo を開くと、履歴の一覧が表示されます。
1. **作業の復元**: 履歴をクリックすると該当の課題ページに移動します。

### 🔒 プライバシーとセキュリティ

- **完全ローカル実行**: 収集したIssue情報と閲覧履歴はブラウザのIndexedDBに保存し、外部サーバーへ送信しません。
- **トラッキングなし**: アクセス解析や広告、外部サービスへのデータ送信は一切行いません。
- **透明性**: Vanilla JS で記述されており、依存関係によるブラックボックスがありません。

### 📄 免責事項 (Disclaimer)

本ソフトウェアは個人開発によるオープンソースプロジェクトであり、無保証です。利用により生じたいかなる損害についても、開発者は一切の責任を負いません。自己責任でご利用ください。

### ライセンス

[MIT License](LICENSE)

ストア掲載文の正本: [store-listing/](store-listing/)
