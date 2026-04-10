import { useRouter, useSearchParams } from "next/navigation";
import { useMemo } from "react";

export const useQueryParam = () => {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Parse current query params into an object
  const query = useMemo(() => {
    const paramsObj: Record<string, string> = {};
    if (searchParams) {
      for (const [key, value] of searchParams.entries()) {
        paramsObj[key] = value;
      }
    }
    return paramsObj;
  }, [searchParams]);

  const setQueryParam = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams?.toString());

    params.set(key, value);

    const newUrl = `${window.location.pathname}?${params.toString()}`;

    router.push(newUrl);
  };

  return { query, setQueryParam };
};
