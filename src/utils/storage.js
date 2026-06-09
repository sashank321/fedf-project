/**
 * localStorage utility helpers with JSON serialization
 */

export function getItem(key, defaultValue = null) {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (error) {
    console.error(`Error reading localStorage key "${key}":`, error);
    return defaultValue;
  }
}

export function setItem(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.error(`Error writing localStorage key "${key}":`, error);
    return false;
  }
}

export function removeItem(key) {
  try {
    localStorage.removeItem(key);
    return true;
  } catch (error) {
    console.error(`Error removing localStorage key "${key}":`, error);
    return false;
  }
}

export function clearAll() {
  try {
    const keys = Object.keys(localStorage).filter(k => k.startsWith('financeos_'));
    keys.forEach(k => localStorage.removeItem(k));
    return true;
  } catch (error) {
    console.error('Error clearing localStorage:', error);
    return false;
  }
}
