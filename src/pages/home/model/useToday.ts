import { useEffect, useState } from 'react';

import { dayKey } from '@/shared/lib/dates';

const currentDay = () => dayKey(new Date());

// Keep a tab left open overnight current, including after the device wakes up.
export const useToday = () => {
  const [today, setToday] = useState(currentDay);

  useEffect(() => {
    let timer: number;

    const refresh = () => {
      window.clearTimeout(timer);
      const now = new Date();
      const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
      setToday(dayKey(now));
      timer = window.setTimeout(refresh, midnight.getTime() - now.getTime());
    };

    refresh();
    document.addEventListener('visibilitychange', refresh);

    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('visibilitychange', refresh);
    };
  }, []);

  return today;
};
