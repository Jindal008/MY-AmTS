export class NotificationService {
  /**
   * Request permission for browser notifications
   */
  static async requestPermission(): Promise<NotificationPermission> {
    if (!("Notification" in window)) {
      console.error("This browser does not support desktop notification");
      return "denied";
    }

    const permission = await Notification.requestPermission();
    
    if (permission === "granted") {
      this.registerServiceWorker();
    }
    
    return permission;
  }

  /**
   * Register the Service Worker for background notifications
   */
  static async registerServiceWorker() {
    if ('serviceWorker' in navigator) {
      try {
        const registration = await navigator.serviceWorker.register('/sw.js');
        console.log('Service Worker registered with scope:', registration.scope);
        return registration;
      } catch (error) {
        console.error('Service Worker registration failed:', error);
      }
    }
  }

  /**
   * Send a system notification (handles both foreground and background proxy)
   */
  static async sendNotification(title: string, options?: NotificationOptions) {
    if (!("Notification" in window)) return;
    
    if (Notification.permission === "granted") {
      // Try to use the service worker if available for better background support
      const registration = await navigator.serviceWorker.ready;
      if (registration) {
        registration.showNotification(title, {
          icon: "/favicon.ico",
          badge: "/favicon.ico",
          ...options,
        });
      } else {
        // Fallback to standard notification
        const notification = new Notification(title, {
          icon: "/favicon.ico",
          badge: "/favicon.ico",
          ...options,
        });

        notification.onclick = () => {
          window.focus();
          notification.close();
        };
      }
    }
  }

  /**
   * Check if notification permission is granted
   */
  static get permissionStatus(): NotificationPermission {
    if (!("Notification" in window)) return "denied";
    return Notification.permission;
  }
}
