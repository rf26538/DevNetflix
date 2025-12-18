import { useState, useRef } from "react";
import Header from "./Header";
import { checkValidData } from "../utils/validation";
import { useNavigate } from "react-router-dom";
import { auth } from "../utils/firebase";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile
} from "firebase/auth";

const Login = () => {
  const [isSignInFrom, setIsSignInForm] = useState(true);
  const [error, setError] = useState(false);

  const navigate = useNavigate();

  const email = useRef(null);
  const password = useRef(null);
  const name = useRef(null);

  const toggaleSignInForm = () => {
    setIsSignInForm(!isSignInFrom);
  };

  const handleButtonClick = () => {
    const msg = checkValidData(
      email.current.value,
      password.current.value,
      isSignInFrom ? undefined : name.current.value
    );
    setError(msg);
    if (msg) return;

    if (!isSignInFrom) {
      createUserWithEmailAndPassword(
        auth,
        email.current.value,
        password.current.value
      )
        .then((userCredential) => {
          const user = userCredential.user;
          updateProfile(user, {
            displayName: name.current.value, photoURL: "https://i0.wp.com/picjumbo.com/wp-content/uploads/tiger-eyes-looking-from-the-bushes-free-image.jpeg?h=800&quality=80"
          }).then(() => {
            navigate("/Browse");
          }).catch((error) => {
            setError(error.message);
          });
        })
        .catch((error) => {
          const errorCode = error.code;
          const errorMessage = error.message;
          setError(errorCode + "-" + errorMessage);
        });
    } else {
      signInWithEmailAndPassword( 
        auth,
        email.current.value,
        password.current.value
      )
        .then((userCredential) => {
          const user = userCredential.user;
          console.log(user);
          navigate("/Browse");
        })
        .catch((error) => {
          const errorCode = error.code;
          const errorMessage = error.message;
          setError(errorCode + "-" + errorMessage);
        });
    }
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
      <form
        onSubmit={(e) => e.preventDefault()}
        className="absolute z-10 w-96 p-8 bg-black/70 rounded-lg text-white top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
      >
        <h1 className="font-bold text-3xl mb-6">
          {isSignInFrom ? "Sign In" : "Sign Up"}
        </h1>

        {!isSignInFrom && (
          <input
            ref={name}
            type="text"
            name="name"
            placeholder="Full Name"
            className="p-2 my-3 w-full bg-gray-800 rounded-md"
          />
        )}

        <input
          ref={email}
          type="text"
          name="email"
          placeholder="Email"
          className="p-2 my-3 w-full bg-gray-800 rounded-md"
        />

        <input
          ref={password}
          type="password"
          name="password"
          placeholder="Password"
          className="p-2 my-3 w-full bg-gray-800 rounded-md"
        />
        <p className="text-red-500 font-bold text-xs">{error}</p>

        <button
          className="p-2 mt-6 bg-red-700 rounded-lg w-full font-semibold"
          onClick={handleButtonClick}
        >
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
