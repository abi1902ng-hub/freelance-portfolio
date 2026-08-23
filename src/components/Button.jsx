import { Link } from "react-router-dom";
import "./Button.css";

/**
 * Universal button/link. Renders an <a> for external hrefs, a router
 * <Link> for internal `to` paths, or a <button> when neither is given.
 */
export default function Button({
  children,
  to,
  href,
  onClick,
  variant = "primary", // primary | ghost | whatsapp
  className = "",
  ...rest
}) {
  const classes = `btn btn-${variant} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        target={rest.target ?? "_blank"}
        rel="noopener noreferrer"
        {...rest}
      >
        {children}
      </a>
    );
  }

  return (
    <button className={classes} onClick={onClick} {...rest}>
      {children}
    </button>
  );
}
