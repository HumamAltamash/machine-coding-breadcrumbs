import { Link, useLocation } from "react-router-dom";

function Breadcrumbs() {
  const location = useLocation();
  const pathname = location.pathname;
  const pathNames = pathname.split("/").filter(Boolean);

  return (
    <div className="breadcrumbs">
      <Link to="/">Home</Link>
      {pathNames.map((name, index) => {
        const to = "/" + pathNames.slice(0, index + 1).join("/");
        return (
          <span key={index}>
            <span> / </span>
            <Link to={to}>{name.charAt(0).toUpperCase() + name.slice(1)}</Link>
          </span>
        );
      })}
    </div>
  );
}

export default Breadcrumbs;
