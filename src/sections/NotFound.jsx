import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="h-screen flex items-center justify-center flex-col">
      <h1 className="text-5xl font-bold">404</h1>

      <Link to="/" className="text-red-500 mt-4">
        Go Home
      </Link>
    </div>
  );
}

export default NotFound;