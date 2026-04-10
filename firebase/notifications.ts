export class NotificationService {
  static async requestPermission() {
    
    if ("Notification" in window) {
      return Notification.requestPermission();
    }
    return "denied";
  }

  static showNotification(title: string, options?: NotificationOptions) {
    if (Notification.permission === "granted") {
      new Notification(title, options);
    }
  }
}
