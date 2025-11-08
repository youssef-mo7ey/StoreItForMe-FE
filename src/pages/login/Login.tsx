import Logo from "../../assets/logos/Logo.png";
const Login = () => {
  return (
    <div className="flex w-full min-h-screen">
      <div className="w-1/2 flex flex-col items-center ">
        <div className="w-full  flex flex-col gap-4 mt-24 items-center">
          <div className="logo flex flex-col items-center">
            <img src={Logo} alt="" className="w-1/12" />
            <h2 className="text-xl font-bold text-[#8ba7f8]">StoreIt4Me</h2>
          </div>
          <h2 className="text-5xl font-bold text-[#8ba7f8]">Stress-free</h2>
          <h2 className="text-5xl font-bold capitalize">student storage and moving</h2>
          <p className="text-gray-500 text-lg">
            {/* Sign up In 5 minutes and we' II handle your move for you */}
            Sign In to your account and manage your storage and moving needs
          </p>
        </div>
      </div>
      <div className="w-1/2">
        <div className="flex flex-col items-center mt-24">
          <h2 className="text-3xl font-bold mb-6">Login to Your Account</h2>
          <form className="w-3/4 flex flex-col gap-4">
            <input
              type="email"
              placeholder="Email"
              className="border border-gray-300 rounded-md p-2"
            />
            <input
              type="password"
              placeholder="Password"
              className="border border-gray-300 rounded-md p-2"
            />
            <button
              type="submit"
              className="disabled:bg-[#8ba7f8] bg-[#5673e0] text-white py-2 rounded-md disabled:cursor-not-allowed hover:bg-[#435ecf] cursor-pointer
              "
            >
              Login
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
