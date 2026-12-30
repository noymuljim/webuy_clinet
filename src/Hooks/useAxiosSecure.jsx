import axios from 'axios';
import useAuth from './useAuth';
import { useEffect } from 'react';
import { useNavigate } from 'react-router';

const axiosSecure =axios.create({
    baseURL:'https://webuy-server.vercel.app'
})


const useAxiosSecure = () => {
    const{user,LogOut}=useAuth();
        const navigate = useNavigate()


    useEffect(()=>{
    const reqInterceptor= axiosSecure.interceptors.request.use(async config=>{
        if (user) {
        const token = await user.getIdToken();
        config.headers.Authorization = `Bearer ${token}`;
    }
         return config;
    })

    const resInterceptor= axiosSecure.interceptors.response.use(response=>{
        return response;
        
    },
    (error) => {
            console.log(error);
             const statusCode = error.status;
                if (statusCode === 401 || statusCode === 403) {
                    LogOut()
                        .then(() => {
                            navigate('/login')
                        })
                }
            return Promise.reject(error)
        }
)
    
     return()=>{
           axiosSecure.interceptors.request.eject(reqInterceptor);
            axiosSecure.interceptors.response.eject(resInterceptor);
        }

},[navigate,user,LogOut])
    return axiosSecure;
};

export default useAxiosSecure;