import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "../../../Hooks/useAxiosSecure";
import { RxCrossCircled } from "react-icons/rx";
import { TiTick } from "react-icons/ti";
import Swal from "sweetalert2";
import { useState } from "react";

const ManageAdmin = () => {
    const [searchText, setSearchText] = useState('')

    const axiosSecure = useAxiosSecure()
    const { data: users = [], refetch, } = useQuery({
        queryKey: ['users',searchText],
        queryFn: async () => {
            const res = await axiosSecure.get(`/users?searchText=${searchText}`);
            return res.data
        }
    })

   const handleManageAdmin = (user, role) => {

    Swal.fire({
        title: "Are you sure?",
        text: `Do you want to change ${user.displayName}'s role to ${role}?`,
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#197838",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, change role",
        cancelButtonText: "Cancel"
    }).then((result) => {

        if (result.isConfirmed) {

            const roleInfo = { role };

            axiosSecure.patch(`/users/${user._id}/role`, roleInfo)
                .then(res => {
                    if (res.data.modifiedCount) {
                        refetch();

                        Swal.fire({
                            position: "top-end",
                            icon: "success",
                            title: `${user.displayName} marked as ${role}`,
                            showConfirmButton: false,
                            timer: 1500
                        });
                    }
                });
        }
    });
};

    const handleMakeAdmin = (user) => {
        handleManageAdmin(user, 'admin')
    }
    const handleRemoveAdmin = (user) => {
        handleManageAdmin(user, 'user')
    }
    return (
        <div className="bg-white p-3 rounded-3xl">
         <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

      

    <div className="mb-6 flex w-full flex-col justify-between gap-4 sm:flex-row sm:items-center">
    <div className="flex shrink-0 items-center gap-3">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Manage Users
        </h1>
        <span className="rounded-full border border-slate-200/80 bg-white px-2.5 py-0.5 text-xs font-semibold text-slate-700 shadow-2xs">
            {users.length}
        </span>
    </div>

    <label className="group flex w-full items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 shadow-2xs transition-all focus-within:border-[#3DA25E] focus-within:ring-4 focus-within:ring-[#3DA25E]/10 hover:border-slate-300 sm:w-72">
        <svg
            className="h-4 w-4 shrink-0 text-slate-400 transition-colors group-focus-within:text-[#197838]"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
        >
            <g
                strokeLinejoin="round"
                strokeLinecap="round"
                strokeWidth="2.25"
                fill="none"
                stroke="currentColor"
            >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
            </g>
        </svg>

        <input
            onChange={(e) => setSearchText(e.target.value)}
            type="search"
            className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
            placeholder="Search users"
        />
    </label>
</div>


          




 
</div>




            <div className="overflow-x-auto">
                <table className="table">
                    {/* head */}
                    <thead>
                        <tr>
                            <th>
                                #
                            </th>
                            <th>User</th>
                            <th>Email</th>
                            <th>Role</th>
                            <th>Handle admin</th>
                        </tr>
                    </thead>
                    <tbody>
                        {/* row 1 */}
                        {
                            users.map((user, index) => <tr key={user._id}>
                                <td>
                                    {index + 1}
                                </td>

                                <td>
                                    <div className="flex items-center gap-3">
                                        <div className="avatar">
                                            <div className="mask mask-squircle h-12 w-12">
                                                <img
                                                    src={user.photoURL}
                                                    alt="Avatar Tailwind CSS Component" />
                                            </div>
                                        </div>
                                        <div>
                                            <div className="font-bold">{user.displayName}</div>
                                        </div>
                                    </div>
                                </td>
                                <td>
                                    {user.email}
                                </td>
                                <td>
                                    {user.role}
                                </td>

                                <td>
                                    {
                                        user.role === 'admin' ?
                                            <button onClick={() => handleRemoveAdmin(user)}
                                                className='btn btn-sm px-10 rounded-2xl bg-[#88c54e] hover:bg-[#469808] text-white'>
                                                 <TiTick />
                                            </button> :
                                            <button onClick={() => handleMakeAdmin(user)}
                                                className='btn btn-sm px-10 rounded-2xl hover:bg-red-600 bg-black text-white'>
                                               <RxCrossCircled />

                                            </button>

                                    }
                                </td>

                            </tr>)
                        }



                    </tbody>


                </table>
            </div>
        </div>
    );
};

export default ManageAdmin;