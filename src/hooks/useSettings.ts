import { useState, useEffect } from 'react';
import { Settings } from '../types/settings';

const defaultSettings: Settings = {
  theme: 'light',
  typingMode: 'standard',
  textSource: 'english',
};

export const useSettings = () => {
  const [settings, setSettings] = useState<Settings>(defaultSettings);

  useEffect(() => {
    const savedSettings = localStorage.getItem('typingAppSettings');
    if (savedSettings) {
      setSettings(JSON.parse(savedSettings));
    }
  }, []);

  const updateSettings = (newSettings: Partial<Settings>) => {
    const updatedSettings = { ...settings, ...newSettings };
    setSettings(updatedSettings);
    localStorage.setItem('typingAppSettings', JSON.stringify(updatedSettings));
  };

  return { settings, updateSettings };
};