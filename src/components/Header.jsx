import { useEffect } from "react";
import { auth } from "../utils/firebase";
import { signOut,onAuthStateChanged } from "firebase/auth";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { addUser, removeUser } from "../redux/slices/userSlice";
import { NETFLIX_LOGO } from "../utils/constants"

const Header = () => {
    const navigate = useNavigate();
    const user = useSelector(store => store.user);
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
        signOut(auth).then(() => {})
        .catch((error) => {
            navigate("/error")
        });
    };

  return (
    <div className="absolute top-0 left-0 w-full z-20 bg-linear-to-b from-black flex justify-between">
      <img
        className="w-44"
        src={ NETFLIX_LOGO }
        alt="logo"
      />
      {user && (
        <div className="flex p-2">
          <img
            src={user.photoURL}
            alt="usericon"
            className="w-10 h-10 rounded-md"
          />
          <button
            onClick={handleSignOut}
            className="font-bold text-white cursor-pointer"
          >
            (Sign Out)
          </button>
        </div>
      )

      }
    </div>
  );
};

export default Header;
