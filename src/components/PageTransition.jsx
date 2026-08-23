import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import "./PageTransition.css";

/**
 * Each page mounts fresh on route change (keyed by pathname in App.jsx),
 * so this simply plays a fade + slight-slide-in entrance and resets scroll.
 */
export default function PageTransition({ children }) {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return <div className="page-transition">{children}</div>;
}
