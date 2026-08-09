/**
 * Universal SCORM 1.2 & SCORM 2004 API Integration Helper
 */

class ScormAPI {
  private api: any = null;
  private version: '1.2' | '2004' | null = null;
  private initialized: boolean = false;
  private startTime: number | null = null;

  constructor() {
    this.findAndBindAPI();
  }

  private findAndBindAPI() {
    if (typeof window === 'undefined') return;

    const result = this.scanForAPI(window);
    if (result) {
      this.api = result.api;
      this.version = result.version;
      console.log(`SCORM API found: Version ${this.version}`);
    } else {
      console.log("SCORM API not detected (standalone/offline mode).");
    }
  }

  private scanForAPI(win: Window): { api: any; version: '1.2' | '2004' } | null {
    let currentWindow: Window | null = win;
    let findAttempts = 0;
    const maxAttempts = 20;

    while (currentWindow && findAttempts < maxAttempts) {
      findAttempts++;

      // Check current window for SCORM 1.2 or 2004
      try {
        if ((currentWindow as any).API) {
          return { api: (currentWindow as any).API, version: '1.2' };
        }
        if ((currentWindow as any).API_1484_11) {
          return { api: (currentWindow as any).API_1484_11, version: '2004' };
        }
      } catch (e) {
        // Ignore cross-origin read error
      }

      // Check parent window
      let parentWindow: Window | null = null;
      try {
        if (currentWindow.parent && currentWindow.parent !== currentWindow) {
          parentWindow = currentWindow.parent;
        }
      } catch (e) {
        parentWindow = null;
      }

      if (parentWindow) {
        currentWindow = parentWindow;
      } else {
        // Try opener if parent is not accessible
        try {
          if (currentWindow.opener) {
            currentWindow = currentWindow.opener;
          } else {
            currentWindow = null;
          }
        } catch (e) {
          currentWindow = null;
        }
      }
    }

    // Secondary attempt: check window.top if possible
    try {
      if (window.top && (window.top as any).API) {
        return { api: (window.top as any).API, version: '1.2' };
      }
      if (window.top && (window.top as any).API_1484_11) {
        return { api: (window.top as any).API_1484_11, version: '2004' };
      }
    } catch (e) {
      // Ignore cross-origin error
    }

    return null;
  }

  public isLMS(): boolean {
    if (!this.api) {
      this.findAndBindAPI();
    }
    return !!this.api;
  }

  public initialize(): boolean {
    if (this.initialized) return true;
    if (!this.api) {
      this.findAndBindAPI();
    }

    if (!this.api) return false;

    try {
      let result = "false";
      if (this.version === '1.2') {
        result = String(this.api.LMSInitialize(""));
      } else if (this.version === '2004') {
        result = String(this.api.Initialize(""));
      }

      this.initialized = (result === "true");

      if (this.initialized) {
        this.startTime = Date.now();
        console.log(`SCORM ${this.version}: LMS initialized successfully.`);

        // Register unload/pagehide/visibilitychange listeners
        this.setupUnloadListeners();

        // Initialize status if not already completed/passed
        const status = this.getLessonStatus();
        if (status !== "completed" && status !== "passed") {
          this.setLessonStatus("incomplete");
          this.commit();
        }
      } else {
        console.warn(`SCORM ${this.version}: LMS initialization returned false. Error: ${this.getLastError()}`);
      }

      return this.initialized;
    } catch (e) {
      console.error(`SCORM ${this.version}: Initialization failed:`, e);
      return false;
    }
  }

  private setupUnloadListeners() {
    const handleUnload = () => {
      this.finish();
    };

    window.addEventListener('beforeunload', handleUnload);
    window.addEventListener('unload', handleUnload);
    window.addEventListener('pagehide', handleUnload);

    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') {
        this.commit();
      }
    });
  }

  public getLessonStatus(): string {
    if (!this.api) this.findAndBindAPI();
    if (!this.api) return "";
    this.initialize();
    if (!this.initialized) return "";

    try {
      if (this.version === '1.2') {
        return this.api.LMSGetValue("cmi.core.lesson_status") || "";
      } else if (this.version === '2004') {
        return this.api.GetValue("cmi.completion_status") || "";
      }
    } catch (e) {
      console.error("SCORM: getLessonStatus failed:", e);
    }
    return "";
  }

  public setLessonStatus(status: "incomplete" | "completed" | "passed" | "failed") {
    if (!this.api || !this.initialized) return;
    try {
      if (this.version === '1.2') {
        this.api.LMSSetValue("cmi.core.lesson_status", status);
      } else if (this.version === '2004') {
        this.api.SetValue("cmi.completion_status", status);
        if (status === "completed" || status === "passed") {
          this.api.SetValue("cmi.success_status", status === "passed" ? "passed" : "passed");
        }
      }
    } catch (e) {
      console.error("SCORM: setLessonStatus failed:", e);
    }
  }

  public getSuspendData(): string {
    if (!this.api) this.findAndBindAPI();
    if (!this.api) return "";
    this.initialize();
    if (!this.initialized) return "";

    try {
      if (this.version === '1.2') {
        return this.api.LMSGetValue("cmi.suspend_data") || "";
      } else if (this.version === '2004') {
        return this.api.GetValue("cmi.suspend_data") || "";
      }
    } catch (e) {
      console.error("SCORM: getSuspendData failed:", e);
    }
    return "";
  }

  public setSuspendData(data: string) {
    if (!this.api) this.findAndBindAPI();
    if (!this.api) return;
    this.initialize();
    if (!this.initialized) return;

    try {
      if (this.version === '1.2') {
        this.api.LMSSetValue("cmi.suspend_data", data);
        this.api.LMSSetValue("cmi.core.exit", "suspend");
      } else if (this.version === '2004') {
        this.api.SetValue("cmi.suspend_data", data);
        this.api.SetValue("cmi.exit", "suspend");
      }
      this.commit();
      console.log("SCORM: Suspend data saved successfully.");
    } catch (e) {
      console.error("SCORM: setSuspendData failed:", e);
    }
  }

  public setProgress(answeredCount: number, totalQuestions: number) {
    if (!this.api) this.findAndBindAPI();
    if (!this.api) return;
    this.initialize();
    if (!this.initialized) return;

    try {
      const percent = Math.min(100, Math.max(0, Math.round((answeredCount / totalQuestions) * 100)));

      if (this.version === '1.2') {
        this.api.LMSSetValue("cmi.core.lesson_location", `question_${answeredCount}`);
        this.api.LMSSetValue("cmi.core.score.raw", percent.toString());
        this.api.LMSSetValue("cmi.core.score.min", "0");
        this.api.LMSSetValue("cmi.core.score.max", "100");
      } else if (this.version === '2004') {
        this.api.SetValue("cmi.location", `question_${answeredCount}`);
        this.api.SetValue("cmi.score.raw", percent.toString());
        this.api.SetValue("cmi.score.min", "0");
        this.api.SetValue("cmi.score.max", "100");
        this.api.SetValue("cmi.score.scaled", (percent / 100).toFixed(2));
      }

      this.commit();
      console.log(`SCORM ${this.version}: Progress updated (${answeredCount}/${totalQuestions} = ${percent}%).`);
    } catch (e) {
      console.error("SCORM: setProgress failed:", e);
    }
  }

  public complete() {
    if (!this.api) this.findAndBindAPI();
    if (!this.api) return;
    this.initialize();
    if (!this.initialized) return;

    try {
      this.setLessonStatus("completed");

      if (this.version === '1.2') {
        this.api.LMSSetValue("cmi.core.score.raw", "100");
        this.api.LMSSetValue("cmi.core.exit", "");
      } else if (this.version === '2004') {
        this.api.SetValue("cmi.score.raw", "100");
        this.api.SetValue("cmi.score.scaled", "1.0");
        this.api.SetValue("cmi.exit", "");
      }

      this.commit();
      console.log("SCORM: Course completed successfully.");
    } catch (e) {
      console.error("SCORM: complete failed:", e);
    }
  }

  public commit() {
    if (!this.api || !this.initialized) return;
    try {
      if (this.version === '1.2') {
        this.api.LMSCommit("");
      } else if (this.version === '2004') {
        this.api.Commit("");
      }
    } catch (e) {
      console.error("SCORM: commit failed:", e);
    }
  }

  public finish() {
    if (!this.api || !this.initialized) return;

    try {
      // Calculate session time
      if (this.startTime) {
        const elapsedTimeMs = Date.now() - this.startTime;
        this.setSessionTime(elapsedTimeMs);
      }

      this.commit();

      if (this.version === '1.2') {
        this.api.LMSFinish("");
      } else if (this.version === '2004') {
        this.api.Terminate("");
      }

      this.initialized = false;
      console.log("SCORM: LMS session terminated cleanly.");
    } catch (e) {
      console.error("SCORM: finish failed:", e);
    }
  }

  private setSessionTime(elapsedTimeMs: number) {
    if (!this.api || !this.initialized) return;

    try {
      const totalSeconds = Math.floor(elapsedTimeMs / 1000);
      const hours = Math.floor(totalSeconds / 3600);
      const minutes = Math.floor((totalSeconds % 3600) / 60);
      const seconds = totalSeconds % 60;

      if (this.version === '1.2') {
        const formatted = [
          hours.toString().padStart(2, '0'),
          minutes.toString().padStart(2, '0'),
          seconds.toString().padStart(2, '0')
        ].join(':');
        this.api.LMSSetValue("cmi.core.session_time", formatted);
      } else if (this.version === '2004') {
        const formatted = `PT${hours}H${minutes}M${seconds}S`;
        this.api.SetValue("cmi.session_time", formatted);
      }
    } catch (e) {
      console.error("SCORM: setSessionTime failed:", e);
    }
  }

  public getLastError(): string {
    if (!this.api) return "No API found";
    try {
      if (this.version === '1.2') {
        const code = this.api.LMSGetLastError();
        const msg = this.api.LMSGetErrorString(code);
        return `Code ${code}: ${msg}`;
      } else if (this.version === '2004') {
        const code = this.api.GetLastError();
        const msg = this.api.GetErrorString(code);
        return `Code ${code}: ${msg}`;
      }
    } catch (e) {
      return String(e);
    }
    return "";
  }
}

export const scorm = new ScormAPI();

