/**
 * Web Audio & Notification System for IPP
 * Compliant with web standard permissions & audio policies
 */

class NotificationSoundService {
  private audioCtx: AudioContext | null = null;
  private soundEnabled: boolean = true;

  public isSoundEnabled(): boolean {
    return this.soundEnabled;
  }

  public setSoundEnabled(enabled: boolean): void {
    this.soundEnabled = enabled;
  }

  private getAudioContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.audioCtx) {
      const AudioCtxClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtxClass) {
        this.audioCtx = new AudioCtxClass();
      }
    }
    if (this.audioCtx && this.audioCtx.state === 'suspended') {
      this.audioCtx.resume().catch(() => {});
    }
    return this.audioCtx;
  }

  /**
   * Plays a clean, subtle institutional chime (two-tone chord)
   */
  public playChime(priority: 'information' | 'important' | 'urgent' = 'information') {
    try {
      const ctx = this.getAudioContext();
      if (!ctx) return;

      const now = ctx.currentTime;
      const primaryFreq = priority === 'urgent' ? 880 : priority === 'important' ? 659.25 : 523.25; // A5, E5, or C5
      const secondaryFreq = priority === 'urgent' ? 1174.66 : priority === 'important' ? 783.99 : 659.25; // D6, G5, or E5

      // First note
      const osc1 = ctx.createOscillator();
      const gain1 = ctx.createGain();
      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(primaryFreq, now);
      gain1.gain.setValueAtTime(0, now);
      gain1.gain.linearRampToValueAtTime(0.18, now + 0.04);
      gain1.gain.exponentialRampToValueAtTime(0.0001, now + 0.55);

      osc1.connect(gain1);
      gain1.connect(ctx.destination);
      osc1.start(now);
      osc1.stop(now + 0.6);

      // Second harmonizing note
      const osc2 = ctx.createOscillator();
      const gain2 = ctx.createGain();
      osc2.type = 'triangle';
      osc2.frequency.setValueAtTime(secondaryFreq, now + 0.12);
      gain2.gain.setValueAtTime(0, now + 0.12);
      gain2.gain.linearRampToValueAtTime(0.12, now + 0.16);
      gain2.gain.exponentialRampToValueAtTime(0.0001, now + 0.85);

      osc2.connect(gain2);
      gain2.connect(ctx.destination);
      osc2.start(now + 0.12);
      osc2.stop(now + 0.9);
    } catch {
      // Audio might be blocked by browser autoplay policy until user interaction
    }
  }

  /**
   * Request native browser notification permission
   */
  public async requestPermission(): Promise<NotificationPermission> {
    if (typeof window === 'undefined' || !('Notification' in window)) {
      return 'denied';
    }
    try {
      const perm = await Notification.requestPermission();
      return perm;
    } catch {
      return Notification.permission;
    }
  }

  /**
   * Send a system notification if permitted + play sound
   */
  public sendSystemNotification(title: string, options?: NotificationOptions & { priority?: 'information' | 'important' | 'urgent'; playSound?: boolean }) {
    if (options?.playSound !== false) {
      this.playChime(options?.priority || 'information');
    }

    if (typeof window !== 'undefined' && 'Notification' in window && Notification.permission === 'granted') {
      try {
        const notif = new Notification(title, {
          icon: '/favicon.ico',
          badge: '/favicon.ico',
          body: options?.body || 'Nouvelle annonce de l\'Institut Polytechnique LA PAIX',
          ...options,
        });

        notif.onclick = () => {
          window.focus();
          notif.close();
        };
      } catch {
        // Fallback handled in-app
      }
    }
  }
}

export const soundNotificationService = new NotificationSoundService();
