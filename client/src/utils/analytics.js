// Simple analytics tracking
class Analytics {
  constructor() {
    this.events = [];
    this.sessionId = this.generateSessionId();
    this.startTime = Date.now();
  }

  generateSessionId() {
    return 'session_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
  }

  track(eventName, properties = {}) {
    const event = {
      event: eventName,
      properties: {
        ...properties,
        sessionId: this.sessionId,
        timestamp: new Date().toISOString(),
        url: window.location.href,
        userAgent: navigator.userAgent
      }
    };

    this.events.push(event);
    console.log('Analytics Event:', event);

    // Send to server (implement later)
    this.sendToServer(event);
  }

  async sendToServer(event) {
    try {
      await fetch('/api/analytics', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(event)
      });
    } catch (error) {
      console.log('Analytics send failed:', error);
    }
  }

  trackPageView(pageName) {
    this.track('page_view', { page: pageName });
  }

  trackFeatureUse(featureName) {
    this.track('feature_used', { feature: featureName });
  }

  trackUserAction(action, details = {}) {
    this.track('user_action', { action, ...details });
  }

  getSessionStats() {
    return {
      sessionId: this.sessionId,
      duration: Date.now() - this.startTime,
      eventsCount: this.events.length,
      events: this.events
    };
  }
}

export default new Analytics();