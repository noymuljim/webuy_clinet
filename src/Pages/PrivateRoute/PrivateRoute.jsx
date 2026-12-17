import { Navigate, useLocation } from "react-router";
import Loading from "../../Components/Loading";
import useAuth from "../../Hooks/useAuth";

const PrivateRoute = ({children}) => {
    const {user,loading}=useAuth();
    
    const location=useLocation()

    if(loading){
       return <Loading></Loading>
    }
    if(!user){
        return <Navigate state={location.pathname} to="/login"></Navigate>
    }
    return children;
};

export default PrivateRoute;