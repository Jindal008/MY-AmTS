import { useEffect, useRef } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { collection, query, orderBy, onSnapshot, limit } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { NotificationService } from '../services/notificationService';

export default function NotificationManager() {
  const { user, userData } = useAuth();
  const isInitialLoad = useRef(true);
  const processedAlerts = useRef<Set<string>>(new Set());

  useEffect(() => {
    // Poll for permission changes since it's not a reactive state in standard JS
    const checkPermission = setInterval(() => {
      if (NotificationService.permissionStatus === "granted") {
        clearInterval(checkPermission);
        NotificationService.registerServiceWorker();
      }
    }, 2000);

    // Initial check
    if (NotificationService.permissionStatus === "granted") {
      clearInterval(checkPermission);
      NotificationService.registerServiceWorker();
    }

    // We only care about the most recent alerts to avoid notification spam
    const q = query(
      collection(db, "alerts"), 
      orderBy("createdAt", "desc"),
      limit(10)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      if (NotificationService.permissionStatus !== "granted") return;
      
      if (snapshot.empty) {
        isInitialLoad.current = false;
        return;
      }

      const subscribedBuses = (userData as any)?.subscribedBuses || [];

      snapshot.docChanges().forEach((change) => {
        const alertData = change.doc.data() as any;
        const alertId = change.doc.id;

        // Skip if we've already seen this alert in this session
        if (processedAlerts.current.has(alertId)) return;
        processedAlerts.current.add(alertId);

        // On first load, we don't want to notify about historical alerts
        if (isInitialLoad.current) return;

        if (change.type === "added") {
          // 'ALL' represents system-wide updates that everyone should see
          const isRelevant = alertData.bus === "ALL" || subscribedBuses.includes(alertData.bus);
          
          if (isRelevant) {
            NotificationService.sendNotification(alertData.title, {
              body: alertData.desc,
              tag: alertId,
              icon: "/favicon.ico" // Using reliable favicon
            });
          }
        }
      });

      isInitialLoad.current = false;
    }, (error) => {
      console.error("Alerts sync error:", error);
    });

    return () => {
      unsubscribe();
      clearInterval(checkPermission);
    };
  }, [userData]); // Re-run if user data (subscriptions) change

  return null; // This component doesn't render anything
}
