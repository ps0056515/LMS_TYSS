/**
 * Analytics service for tracking training platform usage.
 * Can be extended to persist to database.
 */
const analytics = {
  _events: [],

  /**
   * Track an event.
   * @param {string} eventName - Name of the event
   * @param {object} data - Event data
   */
  track(eventName, data = {}) {
    const event = {
      name: eventName,
      data,
      timestamp: new Date().toISOString()
    };
    this._events.push(event);
    console.log('[Analytics]', eventName, data);
    return event;
  },

  /**
   * Get all tracked events.
   */
  getEvents() {
    return [...this._events];
  },

  /**
   * Clear events (for testing).
   */
  clear() {
    this._events = [];
  }
};

module.exports = analytics;
