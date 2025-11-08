import { useAuth } from "../../hooks/useAuth";

const Home = () => {
  // ✅ Call useAuth INSIDE the component
  const { logout } = useAuth();

  const handleLogout = async () => {
    await logout();
  };

  return (
    <div>
      <h1 className="text-2xl font-bold">Welcome to the Home Page</h1>
      <p className="mt-4">
        This is a protected route. You are successfully logged in!
      </p>
      <button
        onClick={handleLogout}
        className="mt-4 bg-red-600 text-white px-4 py-2 hover:bg-red-700 rounded-md cursor-pointer"
      >
        Logout
      </button>
    </div>
  );
};

export default Home;