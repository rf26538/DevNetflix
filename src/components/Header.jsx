import { useEffect } from "react";
import { auth } from "../utils/firebase";
import { signOut, onAuthStateChanged } from "firebase/auth";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { addUser, removeUser } from "../redux/slices/userSlice";
import { changeLanguage } from "../redux/slices/configSlice";
import { NETFLIX_LOGO, SUPPORTED_LANG } from "../utils/constants";
import { toggleGptSearchView } from "../redux/slices/gptSlice";

const Header = () => {
  const navigate = useNavigate();
  const user = useSelector((store) => store.users);
  const showGptSearch = useSelector((store) => store.gpt.showGptSearch);
  const dispatch = useDispatch();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        const { uid, email, displayName, photoURL } = user;
        dispatch(
          addUser({
            uid: uid,
            email: email,
            displayName: displayName,
            photoURL: photoURL,
          })
        );
        navigate("/Browse");
      } else {
        dispatch(removeUser());
        navigate("/");
      }
    });

    return () => unsubscribe();
  }, []);

  const handleSignOut = () => {
    signOut(auth)
      .then(() => {})
      .catch((error) => {
        navigate("/error");
      });
  };

  const handleGptSearch = () => {
    dispatch(toggleGptSearchView());
  };

  const handleLanguageChange = (e) => {
    dispatch(changeLanguage(e.target.value));
  };

  return (
    <div
      className="absolute top-0 left-0 w-full z-30 
    bg-linear-to-b from-black/80 to-transparent p-4 flex justify-between"
    >
      <img className="w-44" src={NETFLIX_LOGO} alt="logo" />
      {user && (
        <div className="flex items-center gap-4 pr-8">
          {showGptSearch && (
            <select
              className="p-2 m-2 bg-gray-900 text-white rounded-md"
              onChange={handleLanguageChange}
            >
              {SUPPORTED_LANG.map((lang) => (
                <option key={lang.identifier} value={lang.identifier}>
                  {lang.name}
                </option>
              ))}
            </select>
          )}

          <button
            className="py-2 px-2 m-2 bg-purple-800 text-white rounded-lg"
            onClick={handleGptSearch}
          >
           {showGptSearch? "Home" : "GPT Search"}
          </button>
          <img
            src={user.photoURL}
            alt="profile"
            className="w-10 h-10 rounded cursor-pointer"
          />

          <button
            onClick={handleSignOut}
            className="text-sm font-semibold text-white hover:underline"
          >
            Sign Out
          </button>
        </div>
      )}
    </div>
  );
};

export default Header;
