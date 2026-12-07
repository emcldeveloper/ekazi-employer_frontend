import { useEffect } from "react";
import { useUser } from "@/hooks/auth";
import { Outlet } from "react-router-dom";
import { FRONTEND_URL } from "@/config/config";

const ProtectedRoutes = () => {
  const token = localStorage.getItem("token");
  const verified = localStorage.getItem("verified") === "true";

  const { data, isLoading } = useUser();

  useEffect(() => {
    if (!token) {
      window.location.replace(FRONTEND_URL);
      return;
    }

    if (!verified) {
      window.location.replace(`${FRONTEND_URL}/not-verified`);
      return;
    }

    if (isLoading) {
      return;
    }

    if (!isLoading && !data) {
      localStorage.removeItem("token");
      window.location.replace(FRONTEND_URL);
    }
  }, [token, verified, isLoading, data]);

  // The Back button can restore a page from the browser's memory without
  // re-rendering it, so check the token again when that happens.
  useEffect(() => {
    const handlePageShow = (event: PageTransitionEvent) => {
      if (event.persisted && !localStorage.getItem("token")) {
        window.location.replace(FRONTEND_URL);
      }
    };

    window.addEventListener("pageshow", handlePageShow);
    return () => window.removeEventListener("pageshow", handlePageShow);
  }, []);

  if (!token || !data) {
    return null;
  }

  if (!verified) {
    return null;
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-6 min-h-svh">
        Loading...
      </div>
    );
  }

  return <Outlet />;
};

export default ProtectedRoutes;
