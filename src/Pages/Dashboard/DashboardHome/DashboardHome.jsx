import Loading from "../../../Components/Loading";
import useRole from "../../../Hooks/useRole";
import AdminOverview from "./AdminOverview";
import UserOverview from "./UserOverview";

const DashboardHome = () => {
        const { roleLoading, role } = useRole();
         if (roleLoading) {
        return <Loading></Loading>
    }


      if(role=== 'admin'){
        return <AdminOverview></AdminOverview>
    }
   
    else{
        return <UserOverview></UserOverview>
    }
};

export default DashboardHome;