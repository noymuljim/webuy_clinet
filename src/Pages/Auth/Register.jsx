import { useForm } from "react-hook-form";
import useAuth from "../../Hooks/useAuth";

const Register = () => {
    const { register, handleSubmit, formState: { errors } } = useForm();

    const { registerUser } = useAuth()

    const handleRegister = (data) => {
        registerUser(data.email, data.password)
            .then(result => {
                console.log(result.user);
            })
            .catch(error => {
                console.log(error)
            })
      
    }
    return (
        <div>

            <form onSubmit={handleSubmit(handleRegister)}>
                <div className="hero bg-base-200 min-h-screen">
                    <div className="hero-content flex-col lg:flex-row-reverse">
                        <div className="text-center lg:text-left">
                            <h1 className="text-5xl font-bold">Register now!</h1>
                            <p className="py-6">
                                Provident cupiditate voluptatem et in. Quaerat fugiat ut assumenda excepturi exercitationem
                                quasi. In deleniti eaque aut repudiandae et a id nisi.
                            </p>
                        </div>
                        <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
                            <div className="card-body">
                                <fieldset className="fieldset">
                                    <label className="label">Email</label>
                                    <input type="email" {...register('email', { required: true })} className="input" placeholder="Email" />
                                    {errors.email?.type === 'required' &&
                                        <p className='text-red-500'>Email required</p>}

                                    <label className="label">Password</label>
                                    <input type="password" {...register('password', {
                                        required: true, minLength: 6
                                        , pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).+$/

                                    })} className="input" placeholder="Password" />
                                    {
                                        errors.password?.type === 'required' &&
                                        <p>pass required</p>
                                    }
                                    {
                                        errors.password?.type === 'pattern' &&
                                        <p>must have 1 uppercase letter 1 lowercase letter
                                            1 number 1 special</p>
                                    }
                                    {
                                        errors.password?.type === 'minLength' &&
                                        <p>pass need 6 char or more</p>
                                    }
                                    <button className="btn btn-neutral mt-4">Register</button>
                                </fieldset>
                            </div>
                        </div>
                    </div>
                </div>
            </form>
        </div>
    );
};

export default Register;