import {
  useEffect,
  useState
} from "react";

import { useAuth } from "../../hooks/useAuth.js";

import Loader from "./Loader.jsx";

const AuthBootstrap = ({
  children
}) => {
  const {
    loadCurrentUser
  } = useAuth();

  const [ready, setReady] =
    useState(false);

  useEffect(() => {
    let mounted = true;

    const initialize = async () => {
      try {
        await loadCurrentUser();
      } finally {
        if (mounted) {
          setReady(true);
        }
      }
    };

    initialize();

    return () => {
      mounted = false;
    };
  }, [loadCurrentUser]);

  if (!ready) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <Loader
          size="lg"
          text="Loading application..."
        />
      </div>
    );
  }

  return children;
};

export default AuthBootstrap;