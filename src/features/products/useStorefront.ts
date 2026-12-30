import { useEffect, useState } from 'react';
import { getStorefront } from '../../services/storefrontService';

export type Storefront = Awaited<ReturnType<typeof getStorefront>>;

export function useStorefront() {
  const [data, setData] = useState<Storefront>();
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let active = true;
    getStorefront().then(
      (result) => {
        if (active) setData(result);
      },
      () => {
        if (active) setFailed(true);
      },
    );
    return () => {
      active = false;
    };
  }, []);
  return { data, failed };
}
