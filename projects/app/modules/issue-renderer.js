import {
  compareIssueKeys,
  getPriorityWeight,
  compareStatus,
  isUrlMatchHost,
  PRIORITY_MAP,
  STATUS_COLOR_MAP,
  OTHER_COLOR,
} from "../utils.js";

/**
 * 課題リストの表示に関わるレンダリング処理を担当するクラスです。
 */
export class IssueRenderer {
  /**
   * @param {HTMLElement} listElement リストを表示するコンテナ要素
   * @param {Object} db IssuesDB インスタンス
   * @param {Function} onIssueClick 課題クリック時のコールバック
   * @param {Set<string>} loadingUrls 読み込み中の課題URLのセット
   * @param {Function} onOpenSettings 設定パネルを開くコールバック（初回設定導線用）
   */
  constructor(
    listElement,
    db,
    onIssueClick,
    loadingUrls = new Set(),
    onOpenSettings = null,
  ) {
    this.listElement = listElement;
    this.db = db;
    this.onIssueClick = onIssueClick;
    this.loadingUrls = loadingUrls;
    this.onOpenSettings = onOpenSettings;
  }

  /**
   * 課題リストをレンダリングします。
   * 保存されている課題を取得し、現在のソート設定に従って表示します。
   */
  async render() {
    const issues = await this.db.getAllIssues();
    const sortSettings = await this.db.getSortSettings();
    const settings = await this.db.getSettings();
    const projectSettings = await this.db.getProjectSettings();
    const otherCollapsed = await this.db.getOtherCollapsed();

    // ソートの適用
    issues.sort((a, b) => {
      const { type, direction } = sortSettings;
      if (type === "lastAccessed") {
        const result = (a.lastAccessed || 0) - (b.lastAccessed || 0);
        return direction === "desc" ? -result : result;
      }
      if (type === "issueKey") {
        const result = compareIssueKeys(a.issueKey, b.issueKey);
        return direction === "desc" ? -result : result;
      }
      if (type === "priority") {
        const result =
          getPriorityWeight(b.priority) - getPriorityWeight(a.priority);
        return direction === "desc" ? -result : result;
      }
      if (type === "status") {
        return compareStatus(a, b, direction);
      }
      return 0;
    });

    if (issues.length === 0) {
      this.listElement.textContent = "";
      const noHistory = document.createElement("div");
      noHistory.className = "no-history";
      if (settings.length === 0) {
        // Jiraホスト未設定の初回利用時は、設定パネルへの導線を出す
        const title = document.createElement("p");
        title.className = "setup-guide-title";
        title.textContent = chrome.i18n.getMessage("setupJiraTitle");
        const description = document.createElement("p");
        description.textContent = chrome.i18n.getMessage(
          "setupJiraDescription",
        );
        const button = document.createElement("button");
        button.className = "text-btn setup-guide-btn";
        button.textContent = chrome.i18n.getMessage("openSettings");
        button.addEventListener("click", () => {
          if (this.onOpenSettings) this.onOpenSettings();
        });
        noHistory.append(title, description, button);
      } else {
        noHistory.textContent = chrome.i18n.getMessage("noHistory");
      }
      this.listElement.appendChild(noHistory);
      return;
    }

    this.listElement.textContent = "";
    const visibleSettings = settings.filter((s) => s.visible);

    // ホストごとのグルーピング
    const hostGroups = visibleSettings
      .map((host) => {
        const hostIssues = issues.filter((issue) =>
          isUrlMatchHost(issue.url, host.url),
        );
        return { host, issues: hostIssues };
      })
      .filter((group) => group.issues.length > 0);

    const useAccordion = hostGroups.length > 1;

    hostGroups.forEach(({ host, issues: hostIssues }) => {
      if (useAccordion) {
        this.listElement.appendChild(this._createHostHeader(host, settings));
      }

      if (!useAccordion || !host.isCollapsed) {
        this._renderProjectGroups(hostIssues, projectSettings, otherCollapsed);
      }
    });

    // 設定されていないホストの課題を抽出
    const unconfiguredIssues = issues.filter((issue) => {
      return !settings.some((host) => isUrlMatchHost(issue.url, host.url));
    });

    if (unconfiguredIssues.length > 0) {
      this.listElement.appendChild(this._createUnconfiguredHeader());
      unconfiguredIssues.forEach((issue) => {
        // 設定未登録ホストの課題は常に disabled 状態（不透明度0.5、グレースケール）にする。
        const isLoading = this.loadingUrls.has(issue.url);
        this.listElement.appendChild(
          this._createIssueItem(issue, true, isLoading),
        );
      });
    }
  }

  /**
   * ホストグループのヘッダーを作成します。
   * @private
   */
  _createHostHeader(host, allSettings) {
    const header = document.createElement("div");
    header.className = "host-group-header clickable";

    const glyph = document.createElement("span");
    glyph.className = "collapse-glyph";
    const isCollapsed = !!host.isCollapsed;

    const icon = document.createElement("span");
    icon.className = "material-symbols-outlined";
    icon.textContent = isCollapsed ? "arrow_right" : "arrow_drop_down";
    glyph.appendChild(icon);

    header.appendChild(glyph);
    header.addEventListener("click", async () => {
      host.isCollapsed = !host.isCollapsed;
      await this.db.setSettings(allSettings);
    });

    const name = document.createElement("span");
    name.textContent = host.name;
    header.appendChild(name);
    return header;
  }

  /**
   * プロジェクトごとのグルーピング表示を行います。
   * @private
   */
  _renderProjectGroups(hostIssues, projectSettings, otherCollapsed) {
    let remainingIssues = [...hostIssues];

    projectSettings.forEach((proj) => {
      const projIssues = remainingIssues.filter((i) => {
        const parts = i.issueKey.split("-");
        return parts.length > 1 && parts[0] === proj.key;
      });

      if (projIssues.length > 0) {
        remainingIssues = remainingIssues.filter(
          (i) => !projIssues.includes(i),
        );
        this.listElement.appendChild(
          this._createProjectHeader(proj, projectSettings),
        );
        if (!proj.isCollapsed) {
          projIssues.forEach((issue) => {
            // クリック後、読み込み中（loading-state）は disabled スタイルも同時に適用する。
            const isLoading = this.loadingUrls.has(issue.url);
            this.listElement.appendChild(
              this._createIssueItem(issue, isLoading, isLoading),
            );
          });
        }
      }
    });

    if (remainingIssues.length > 0) {
      this.listElement.appendChild(this._createOtherHeader(otherCollapsed));
      if (!otherCollapsed) {
        remainingIssues.forEach((issue) => {
          // その他グループの課題も、読み込み中は disabled スタイルと loading-state を適用。
          const isLoading = this.loadingUrls.has(issue.url);
          this.listElement.appendChild(
            this._createIssueItem(issue, isLoading, isLoading),
          );
        });
      }
    }
  }

  /**
   * プロジェクトグループのヘッダーを作成します。
   * @private
   */
  _createProjectHeader(proj, allProjectSettings) {
    const projHeader = document.createElement("div");
    projHeader.className = "project-group-header";
    projHeader.style.backgroundColor = proj.color + "22";
    projHeader.style.color = proj.color;
    projHeader.style.borderLeft = `4px solid ${proj.color}`;

    const glyph = document.createElement("span");
    glyph.className = "collapse-glyph";
    const isCollapsed = !!proj.isCollapsed;

    const icon = document.createElement("span");
    icon.className = "material-symbols-outlined";
    icon.textContent = isCollapsed ? "arrow_right" : "arrow_drop_down";
    glyph.appendChild(icon);

    projHeader.appendChild(glyph);
    const name = document.createElement("span");
    name.textContent = proj.key;
    projHeader.appendChild(name);

    projHeader.addEventListener("click", async () => {
      proj.isCollapsed = !proj.isCollapsed;
      await this.db.setProjectSettings(allProjectSettings);
    });

    return projHeader;
  }

  /**
   * "設定未登録ホスト"グループのヘッダーを作成します。
   * @private
   */
  _createUnconfiguredHeader() {
    const header = document.createElement("div");
    header.className = "project-group-header unconfigured-header";
    header.style.backgroundColor = OTHER_COLOR + "22";
    header.style.color = OTHER_COLOR;
    header.style.borderLeft = `4px solid ${OTHER_COLOR}`;

    const icon = document.createElement("span");
    icon.className = "material-symbols-outlined";
    icon.textContent = "error_outline";
    header.appendChild(icon);

    const name = document.createElement("span");
    name.textContent =
      chrome.i18n.getMessage("unconfiguredHosts") || "Unconfigured Hosts";
    header.appendChild(name);

    return header;
  }

  /**
   * "その他"グループのヘッダーを作成します。
   * @private
   */
  _createOtherHeader(otherCollapsed) {
    const otherHeader = document.createElement("div");
    otherHeader.className = "project-group-header";
    otherHeader.style.backgroundColor = OTHER_COLOR + "22";
    otherHeader.style.color = OTHER_COLOR;
    otherHeader.style.borderLeft = `4px solid ${OTHER_COLOR}`;

    const glyph = document.createElement("span");
    glyph.className = "collapse-glyph";
    const icon = document.createElement("span");
    icon.className = "material-symbols-outlined";
    icon.textContent = otherCollapsed ? "arrow_right" : "arrow_drop_down";
    glyph.appendChild(icon);

    otherHeader.appendChild(glyph);
    const name = document.createElement("span");
    name.textContent = chrome.i18n.getMessage("other") || "other";
    otherHeader.appendChild(name);

    otherHeader.addEventListener("click", async () => {
      await this.db.setOtherCollapsed(!otherCollapsed);
    });

    return otherHeader;
  }

  /**
   * 課題1件分のアイテム要素を作成します。
   * @private
   * @param {Object} issue 課題オブジェクト
   * @param {boolean} isDisabled 無効化（見た目のみ）の状態か
   * @param {boolean} isLoading 読み込み中（操作不可）の状態か
   */
  _createIssueItem(issue, isDisabled = false, isLoading = false) {
    const item = document.createElement("div");
    // loading-state は pointer-events: none を含み、物理的な操作を無効化する。
    item.className = `issue-item ${isDisabled ? "disabled" : ""} ${
      isLoading ? "loading-state" : ""
    }`;
    item.title = issue.title;

    const indicators = document.createElement("div");
    indicators.className = "status-indicators";

    const openIndicator = document.createElement("div");
    openIndicator.className = `indicator ${issue.isOpened ? "is-opened" : ""}`;
    openIndicator.title = issue.isOpened
      ? chrome.i18n.getMessage("tabOpened")
      : chrome.i18n.getMessage("tabClosed");

    indicators.appendChild(openIndicator);

    const content = document.createElement("div");
    content.className = "issue-content";

    const keySpan = document.createElement("span");
    keySpan.className = "issue-key";
    keySpan.textContent = issue.issueKey;

    const titleSpan = document.createElement("span");
    titleSpan.className = "issue-title";
    titleSpan.textContent = issue.title;

    content.appendChild(keySpan);
    content.appendChild(titleSpan);

    const glyphs = document.createElement("div");
    glyphs.className = "issue-glyphs";

    if (issue.status) {
      const sColor = STATUS_COLOR_MAP[issue.status] || OTHER_COLOR;
      const sBadge = document.createElement("span");
      sBadge.className = "status-badge";
      sBadge.textContent = issue.status;
      sBadge.style.color = sColor;
      sBadge.style.backgroundColor = sColor + "15";
      sBadge.style.border = `1px solid ${sColor}44`;
      sBadge.title = chrome.i18n.getMessage("statusLabel", [issue.status]);
      glyphs.appendChild(sBadge);
    }

    if (issue.priority) {
      const pInfo = PRIORITY_MAP[issue.priority] || {
        glyph: "•",
        color: OTHER_COLOR,
      };
      const pBadge = document.createElement("span");
      pBadge.className = "priority-badge";
      pBadge.textContent = pInfo.glyph;
      pBadge.style.color = pInfo.color;
      pBadge.style.backgroundColor = pInfo.color + "15";
      pBadge.style.border = `1px solid ${pInfo.color}44`;
      pBadge.title = chrome.i18n.getMessage("priorityLabel", [issue.priority]);
      glyphs.appendChild(pBadge);
    }

    item.appendChild(indicators);
    item.appendChild(content);
    item.appendChild(glyphs);

    item.addEventListener("click", () => {
      this.onIssueClick(issue);
    });

    return item;
  }
}
