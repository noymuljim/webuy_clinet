import { useLocation, useNavigate } from "react-router";
import useAuth from "../../Hooks/useAuth";
import useAxiosSecure from "../../Hooks/useAxiosSecure";
import { toast } from "react-toastify";

const SocialLogin = () => {
  const location = useLocation();
  console.log('location in social', location);


  const navigate = useNavigate()
  const axiosSecure = useAxiosSecure()

  const { SignInGoogle } = useAuth();

  const handleGoogleSignIn = () => {
    SignInGoogle()
      .then(result => {
        console.log(result.user)


        const userInfo = {
          email: result.user.email,
displayName: result.user.displayName,
          photoURL: result.user.photoURL
        }
        axiosSecure.post('/users', userInfo)
          .then(res => {
            console.log('user data stored', res.data)
            toast.success("Registration successful! 🎉", {
              position: "bottom-right"
            });

            navigate(location?.state || '/');
          })

      })
      .catch(error => {
        console.log(error)
      })
  }

  return (
    <button
      type="button"
      onClick={handleGoogleSignIn}
      aria-label="Continue with Google"
      className="h-11 w-11 cursor-pointer  rounded-full bg-white border border-slate-200 shadow-sm flex items-center justify-center transition hover:bg-slate-50 hover:border-slate-300 active:scale-95 focus:outline-none focus:ring-2 focus:ring-slate-900/15"
    >
      <svg
        aria-hidden="true"
        className="w-5 h-5"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 512 512"
      >
        <path
          fill="#34a853"
          d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"
        />
        <path
          fill="#4285f4"
          d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"
        />
        <path
          fill="#fbbc02"
          d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"
        />
        <path
          fill="#ea4335"
          d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"
        />
      </svg>
    </button>

  );
};

export default SocialLogin;