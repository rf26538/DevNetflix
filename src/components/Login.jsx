import { useState } from "react";
import Header from "./Header";

const Login = () => {
  const [isSignInFrom, setIsSignInForm] = useState(true);

  const toggaleSignInForm = () => {
    setIsSignInForm(!isSignInFrom);
  };
  return (
    <div className="relative w-full h-screen">
      <Header />
      <div className="absolute inset-0 -z-10">
        <img
          src="https://assets.nflxext.com/ffe/siteui/vlv3/5bbd5406-7b54-42cd-845d-2d5ec7380bff/web/IN-en-20251103-TRIFECTA-perspective_a5e70090-74e0-4244-b0ce-28aae6b063e3_medium.jpg"
          alt="bg"
          className="h-full w-full object-cover"
        />
      </div>
      <form className="absolute z-10 w-96 p-8 bg-black/70 rounded-lg text-white top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <h1 className="font-bold text-3xl mb-6">
          {isSignInFrom ? "Sign In" : "Sign Up"}
        </h1>

        {!isSignInFrom && (
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            className="p-2 my-3 w-full bg-gray-800 rounded-md"
          />
        )}

        <input
          type="text"
          name="email"
          placeholder="Email"
          className="p-2 my-3 w-full bg-gray-800 rounded-md"
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          className="p-2 my-3 w-full bg-gray-800 rounded-md"
        />

        <button className="p-2 mt-6 bg-red-700 rounded-lg w-full font-semibold">
          {isSignInFrom ? "Sign In" : "Sign Up"}
        </button>

        <p className="py-4 cursor-pointer" onClick={toggaleSignInForm}>
          {isSignInFrom
            ? "New to Netflix? Sign Up Now"
            : "Already registered? Sign In Now"}
        </p>
      </form>
    </div>
  );
};

export default Login;
