class SovereignStorageImpl {
  getItem(key: string): string | null {
    const val = localStorage.getItem(key);
    // [!] SANITIZATION: Prevents "undefined" string pollution
    if (val === 'undefined' || val === 'null' || !val) return null;
    return val;
  }

  setItem(key: string, value: any): void {
    if (value === undefined || value === null) {
      this.removeItem(key);
    } else {
      localStorage.setItem(key, String(value));
    }
  }

  removeItem(key: string): void {
    localStorage.removeItem(key);
  }

  getCachedRole(): string | null {
    return this.getItem('RECLAIM_ROLE_CACHE');
  }
}

export const SovereignStorage = new SovereignStorageImpl();
