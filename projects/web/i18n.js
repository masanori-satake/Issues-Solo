const translations = {
  en: {
    title:
      "Issues-Solo - Local-only Chrome extension to manage JIRA browsing history",
    usage: "Usage",
    privacy: "Privacy Policy",
    tagline: "〜Local-only Chrome extension to manage JIRA browsing history〜",
    cta: "Add to Chrome Web Store",
    projectOverview: "Project Overview",
    overviewText:
      "Issues-Solo is a JIRA-specific browsing history management tool designed with privacy as the top priority. It safely records 'which task you saw and when' within your browser, supporting the restoration of your work context.",
    features: "Features",
    featureJira: "JIRA Specialized",
    featureJiraText:
      "Automatically extracts issue keys and titles on the atlassian.net domain and lists them as browsing history.",
    featureLocal: "Complete Local Execution",
    featureLocalText:
      "All data is saved in IndexedDB within the browser. No data is ever sent to external servers.",
    featureM3: "Material 3 UI",
    featureM3Text:
      "Adopts Google Material 3 (M3) design. Operates comfortably in the side panel without interfering with your work.",
    install: "How to Install",
    installStep1: "Access the Chrome Web Store.",
    installStep2: 'Click the "Add to Chrome" button.',
    installStep3:
      "Pinning the extension makes it easier to access from the side panel at any time.",
    copyright: "© 2026 Issues-Solo. All rights reserved.",
    privacyTitle: "Privacy Policy - Issues-Solo",
    usageTitle: "Usage - Issues-Solo",
    backToHome: "Back to Home",
    privacyPolicy: "Privacy Policy",
    usageGuide: "Usage Guide",
    langEn: "English",
    langJa: "日本語",
    privacyMeta:
      "Extension: Issues-Solo (100% Local) / Last updated: 2026-12-20 / Developer: masanori-satake",
    privacyS1Title: "1. Basic policy",
    privacyS1B1:
      "Issues-Solo is a 100% Local extension. The developer does not collect user data. The extension contains no telemetry, analytics, advertising, or tracking, and this website uses no analytics or advertising trackers either.",
    privacyS2Title: "2. Data handled and where it is stored",
    privacyS2B1:
      "To show your Jira browsing history in the side panel, the extension reads the following from Jira issue pages you open and stores it only inside your browser:",
    privacyS2B2:
      "IndexedDB (database “IssuesSoloDB”): issue key, issue title (summary), priority, status, page URL, last-viewed time, and the association with an open tab (tab ID and open/closed state).",
    privacyS2B3:
      "chrome.storage.local: host settings (display name, host/URL pattern, visibility), project settings, sort settings, maximum history count, import modes, and collapsed/expanded display state.",
    privacyS2B4:
      "Nothing is stored in chrome.storage.sync, so history and settings are not synced to other devices by this extension.",
    privacyS2B5:
      "Only when you explicitly use the export feature does the extension copy your history (NDJSON) or settings (JSON) to your clipboard, so that you can paste and import them yourself. Exported content is not sent anywhere by the extension; please handle pasted exports as you would any file containing issue titles and URLs.",
    privacyS3Title: "3. External transmission",
    privacyS3B1:
      "None. The extension makes no network requests of its own (no fetch, XMLHttpRequest, or WebSocket) and sends no data to the developer or to any external server. There is no relay server.",
    privacyS3B2:
      "When you click a history entry, the browser opens or switches to that Jira page as usual; that navigation is a normal browser request to the Jira site you chose to open.",
    privacyS4Title: "4. Permissions and their purposes",
    privacyS4B1:
      "sidePanel — to display the history in the browser side panel.",
    privacyS4B2:
      "tabs — to find, open, and activate Jira tabs, and to notice when a tab is closed or navigates away so the open-tab association can be cleared.",
    privacyS4B3:
      "tabGroups — to expand the tab group containing the target tab when switching to it.",
    privacyS4B4:
      "storage — to save the settings listed in section 2 in chrome.storage.local.",
    privacyS4B5:
      "scripting — to run the content script on Jira hosts you have granted, in order to read the issue key, title, priority, and status shown on the page.",
    privacyS4B6:
      "Host permission https://*.atlassian.net/* — to read issue information on Jira Cloud pages.",
    privacyS4B7:
      "Optional host permission https://*/* — requested only for a specific Jira host (for example a self-hosted Jira in another environment) that you add in the settings, and only after you approve that host. It is not granted for all sites by default.",
    privacyS5Title: "5. Retention and deletion",
    privacyS5B1:
      "History is kept until it exceeds the maximum history count you set (50 by default), at which point the oldest entries are removed automatically. You can also clear all history from within the extension. Uninstalling the extension, or deleting the extension's site data in the browser, removes the IndexedDB history and the chrome.storage.local settings. Clipboard exports you pasted elsewhere are outside the extension and must be deleted where you pasted them.",
    privacyS6Title: "6. Disclosure to third parties",
    privacyS6B1:
      "None. The developer does not receive your data, and no data is sold or shared with third parties.",
    privacyS7Title: "7. Changes to this policy",
    privacyS7B1:
      "If this policy changes, the updated policy will be published on this page and the last-updated date above will be revised.",
    privacyS8Title: "8. Contact",
    privacyS8B1:
      "Questions about this policy or the extension can be sent via GitHub Issues: https://github.com/masanori-satake/Issues-Solo/issues",
    usageHeader1: "1. Automatic History Recording",
    usageText1:
      "When you display a JIRA (atlassian.net) issue page, the issue key and title are automatically saved as history.",
    usageHeader2: "2. Opening the Side Panel",
    usageText2:
      "Click the extension icon in the browser toolbar or select 'Issues-Solo' from the side panel to open the panel.",
    usageHeader3: "3. Checking History and Navigation",
    usageText3:
      "Clicking on a history entry in the side panel will switch to the corresponding JIRA issue tab or open it in a new tab.",
    top: "Top",
  },
  ja: {
    title: "Issues-Solo - JIRA閲覧履歴を記録するローカル完結型Chrome拡張機能",
    usage: "使い方",
    privacy: "プライバシーポリシー",
    tagline: "〜JIRA閲覧履歴を記録するローカル完結型Chrome拡張機能〜",
    cta: "Chrome ウェブストアで追加",
    projectOverview: "プロジェクト概要",
    overviewText:
      "Issues-Soloは、プライバシーを最優先に設計された、JIRA専用の閲覧履歴管理ツールです。「どのタスクをいつ見たか」をブラウザ内に安全に記録し、あなたの作業の文脈復元をサポートします。",
    features: "特徴",
    featureJira: "JIRA特化",
    featureJiraText:
      "JIRAの課題キーとタイトルを自動抽出し、閲覧履歴としてリスト化します。",
    featureLocal: "完全ローカル実行",
    featureLocalText:
      "すべてのデータはブラウザ内の IndexedDB に保存されます。外部サーバーへの送信は一切行われず、機密性の高いJIRAの情報を安全に管理できます。",
    featureM3: "Material 3 UI",
    featureM3Text:
      "Google Material 3 (M3) デザインを採用。サイドパネルで作業を邪魔せず快適に操作できます。",
    install: "インストール方法",
    installStep1: "Chrome ウェブストアにアクセスします。",
    installStep2: "「Chromeに追加」ボタンをクリックします。",
    installStep3:
      "拡張機能の固定をオンにすると、サイドパネルからいつでもアクセスしやすくなります。",
    copyright: "© 2026 Issues-Solo. All rights reserved.",
    privacyTitle: "プライバシーポリシー - Issues-Solo",
    usageTitle: "使い方 - Issues-Solo",
    backToHome: "ホームに戻る",
    privacyPolicy: "プライバシーポリシー",
    usageGuide: "使い方",
    langEn: "English",
    langJa: "日本語",
    privacyMeta:
      "対象拡張機能：Issues-Solo（完全ローカル（100% Local））／最終更新日：2026-12-20／開発者：masanori-satake",
    privacyS1Title: "1. 基本方針",
    privacyS1B1:
      "Issues-Solo は完全ローカル（100% Local）の拡張機能です。開発者はユーザーデータを収集しません。本拡張機能にはテレメトリ、アクセス解析、広告、追跡の仕組みはなく、本ウェブサイトでもアクセス解析や広告トラッキングは使用していません。",
    privacyS2Title: "2. 扱うデータと保存場所",
    privacyS2B1:
      "サイドパネルに Jira の閲覧履歴を表示するため、開いた Jira 課題ページから以下を読み取り、ブラウザ内だけに保存します。",
    privacyS2B2:
      "IndexedDB（データベース「IssuesSoloDB」）：課題キー、課題タイトル（要約）、優先度、ステータス、ページURL、最終表示時刻、開いているタブとの関連付け（タブIDと開閉状態）。",
    privacyS2B3:
      "chrome.storage.local：ホスト設定（表示名、ホスト／URLパターン、表示可否）、プロジェクト設定、並び替え設定、履歴の最大件数、インポート方式、折りたたみ表示の状態。",
    privacyS2B4:
      "chrome.storage.sync には何も保存しないため、履歴や設定が本拡張機能によって他の端末へ同期されることはありません。",
    privacyS2B5:
      "エクスポート機能を明示的に使った場合にのみ、履歴（NDJSON）または設定（JSON）をクリップボードへコピーします。貼り付けて取り込むのは利用者自身の操作です。エクスポート内容が本拡張機能によってどこかへ送信されることはありません。課題タイトルやURLを含む貼り付け先の扱いにはご注意ください。",
    privacyS3Title: "3. 外部送信",
    privacyS3B1:
      "ありません。本拡張機能は自らネットワーク通信（fetch、XMLHttpRequest、WebSocket）を行わず、開発者や外部サーバーへデータを送信しません。中継サーバーもありません。",
    privacyS3B2:
      "履歴項目をクリックすると、ブラウザが通常どおりその Jira ページを開く／切り替えます。これは開くことを選んだ Jira サイトへの通常のブラウザ通信です。",
    privacyS4Title: "4. 権限の利用目的",
    privacyS4B1: "sidePanel：サイドパネルに履歴を表示するため。",
    privacyS4B2:
      "tabs：Jira のタブを探して開く／切り替えるため、およびタブが閉じられた／別ページへ移動したことを検知して関連付けを解除するため。",
    privacyS4B3:
      "tabGroups：切り替え先のタブを含むタブグループを展開するため。",
    privacyS4B4: "storage：第2節の設定を chrome.storage.local に保存するため。",
    privacyS4B5:
      "scripting：許可された Jira ホストでコンテンツスクリプトを実行し、ページに表示されている課題キー、タイトル、優先度、ステータスを読み取るため。",
    privacyS4B6:
      "ホスト権限 https://*.atlassian.net/*：Jira Cloud のページで課題情報を読み取るため。",
    privacyS4B7:
      "任意のホスト権限 https://*/*：設定で追加した特定の Jira ホスト（たとえば他環境の自前 Jira）について、利用者がそのホストを承認した場合にのみ要求します。初期状態で全サイトに許可されるものではありません。",
    privacyS5Title: "5. 保持と削除",
    privacyS5B1:
      "履歴は、設定した最大件数（初期値50件）を超えるまで保持され、超えた分は古いものから自動で削除されます。拡張機能内から履歴を全件削除することもできます。拡張機能をアンインストールするか、ブラウザで拡張機能のサイトデータを削除すると、IndexedDB の履歴と chrome.storage.local の設定は消えます。クリップボード経由で他所へ貼り付けたエクスポートは拡張機能の管理外のため、貼り付け先で削除してください。",
    privacyS6Title: "6. 第三者提供",
    privacyS6B1:
      "ありません。開発者がデータを受け取ることはなく、第三者へ販売・提供することもありません。",
    privacyS7Title: "7. ポリシーの変更",
    privacyS7B1:
      "本ポリシーを変更する場合は、本ページを更新し、冒頭の最終更新日を改めます。",
    privacyS8Title: "8. 問い合わせ",
    privacyS8B1:
      "本ポリシーまたは本拡張機能に関する問い合わせは、GitHub Issues（https://github.com/masanori-satake/Issues-Solo/issues）へお願いいたします。",
    usageHeader1: "1. 履歴の自動記録",
    usageText1:
      "JIRAの課題ページを表示すると、自動的にその課題キーとタイトルが履歴として保存されます。",
    usageHeader2: "2. サイドパネルを開く",
    usageText2:
      "ブラウザのツールバーにある拡張機能アイコンをクリック、またはサイドパネルから「Issues-Solo」を選択してパネルを開きます。",
    usageHeader3: "3. 履歴の確認と移動",
    usageText3:
      "サイドパネルに表示された履歴リストをクリックすると、該当するJIRA課題のタブに切り替わるか、新しいタブで開きます。",
    top: "トップ",
  },
};

function applyTranslations() {
  const userLang = navigator.language.startsWith("ja") ? "ja" : "en";
  const lang = localStorage.getItem("preferred-lang") || userLang;
  const t = translations[lang];

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (t[key]) {
      if (el.tagName === "INPUT" || el.tagName === "TEXTAREA") {
        el.placeholder = t[key];
      } else {
        el.textContent = t[key];
      }
    }
  });

  document.title =
    (window.location.pathname.endsWith("privacy.html")
      ? t.privacyTitle
      : t.title) || document.title;
  const titleEl = document.querySelector('meta[name="title"]');
  if (titleEl) titleEl.setAttribute("content", t.title);

  // Update language switcher active state if it exists
  document.querySelectorAll(".lang-switch").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  applyTranslations();

  document.querySelectorAll(".lang-switch").forEach((btn) => {
    btn.addEventListener("click", () => {
      localStorage.setItem("preferred-lang", btn.dataset.lang);
      applyTranslations();
    });
  });
});
