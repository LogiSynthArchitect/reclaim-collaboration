/**
 * RECLAIM CORE: IAM VALIDATOR (V14.7_FORENSIC)
 */
export class IAMValidator {
  static validate(email: string) {
    const parts = email.split('@');
    if (parts.length !== 2) return { isValid: false, error: "INVALID_FORMAT" };
    const prefix = parts[0];
    const domain = parts[1];
    if (domain !== 'gctu.edu.gh') return { isValid: false, error: "OUTSIDE_WALLED_GARDEN" };
    if (/[0-9]/.test(prefix)) {
      const cleanIndex = prefix.replace(/[^0-9]/g, '');
      if (cleanIndex.length !== 10) return { isValid: false, error: "INVALID_INDEX_LENGTH" };
      return { isValid: true, studentId: cleanIndex };
    } else {
      const staffId = prefix.replace(/[^a-zA-Z]/g, '').toLowerCase();
      return { isValid: true, studentId: staffId };
    }
  }

  /**
   * ForensicValidator (Task 4)
   * logic: Enforces high-entropy markers for private lock knowledge.
   */
  static validateForensicEntropy(value: string): boolean {
    if (!value || value.length < 10) return false;
    // Complexity: Requires at least one numeric/special char or varied case
    const hasComplexity = /[0-9!@#$%^&*]/.test(value) || (/[a-z]/.test(value) && /[A-Z]/.test(value));
    return hasComplexity;
  }
}
