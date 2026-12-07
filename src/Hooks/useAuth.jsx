import { use } from 'react';
import { AuthContext } from '../Pages/Auth/AuthContext';

const useAuth = () => {
    const authInfo= use(AuthContext);

    
    return authInfo
};

export default useAuth;