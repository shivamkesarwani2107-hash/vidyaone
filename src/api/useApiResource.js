import { useEffect, useState } from "react";
import { apiRequest } from "./client";

export default function useApiResource(path, auth = false) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;

    async function load() {
      setLoading(true);
      setError("");

      try {
        const result = await apiRequest(path, {
          auth,
          signal: controller.signal,
        });

        if (active) setData(result);
      } catch (requestError) {
        if (active && requestError.name !== "AbortError") {
          setError(requestError.message || "Unable to load information.");
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    load();

    return () => {
      active = false;
      controller.abort();
    };
  }, [path, auth, reloadKey]);

  const reload = () => setReloadKey((value) => value + 1);

  return { data, loading, error, reload };
}
