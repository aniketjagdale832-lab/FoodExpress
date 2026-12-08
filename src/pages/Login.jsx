import { useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const Login = () => {

    const navigate = useNavigate();
    //   const nameRef = useRef();
    const emailRef = useRef();
    const passRef = useRef();

    useEffect(() => {
        const register = JSON.parse(localStorage.getItem("userRegister"));
        if (register === true) {
            toast.success("Register Succssful");
            localStorage.removeItem("userRegister");
        }
    }, [])


    function handleSubmit(e) {
        e.preventDefault();
        // const name =nameRef.current.value;
        const email = emailRef.current.value;
        const pass = passRef.current.value;

        const users = JSON.parse(localStorage.getItem("users")) || [];


        const user = users.find((u) => (
            u.email === email && u.pass === pass

        ))
        if (user) {

            localStorage.setItem("loggedIn", JSON.stringify(user));
            localStorage.setItem("isLogin", "true");
            navigate('/')
        } else {
            toast.error("Invalid email and password")
        }




    }


    return (
        <>
            <section class="login-section mt-5">

                <div class="container">

                    <div class="row justify-content-center align-items-center">

                        <div class="col-12 col-sm-10 col-md-8 col-lg-5">

                            <div class="card login-card border-0 shadow-lg">

                                <div class="card-body p-4 p-md-5">




                                    <div class="text-center mb-4">

                                        <div class="login-icon">

                                            <i class="bi bi-person-fill"></i>

                                        </div>

                                        <h2 class="fw-bold mt-3">
                                            Welcome Back!
                                        </h2>

                                        <p class="text-muted">
                                            Login to your FoodExpress account
                                        </p>

                                    </div>

                                    <form onSubmit={handleSubmit}>

                                        <div class="mb-3">

                                            <label class="form-label fw-semibold">
                                                Email Address
                                            </label>

                                            <div class="input-group">

                                                <span class="input-group-text">
                                                    <i class="bi bi-envelope"></i>
                                                </span>

                                                <input
                                                    type="email"
                                                    class="form-control"
                                                    placeholder="Enter your email"
                                                    required ref={emailRef} />

                                            </div>

                                        </div>

                                        <div class="mb-3">

                                            <label class="form-label fw-semibold">
                                                Password
                                            </label>

                                            <div class="input-group">

                                                <span class="input-group-text">
                                                    <i class="bi bi-lock"></i>
                                                </span>

                                                <input
                                                    type="password"
                                                    class="form-control"
                                                    placeholder="Enter your password"
                                                    required ref={passRef} />

                                                <button
                                                    class="btn btn-outline-secondary"
                                                    type="button">

                                                    <i class="bi bi-eye"></i>

                                                </button>

                                            </div>

                                        </div>

                                        <div class="d-flex justify-content-between
                                        align-items-center mb-4">

                                            <div class="form-check">

                                                <input
                                                    class="form-check-input"
                                                    type="checkbox"
                                                    id="remember" />

                                                <label
                                                    class="form-check-label"
                                                    for="remember">

                                                    Remember me

                                                </label>

                                            </div>


                                            <a
                                                href="#"
                                                class="text-warning text-decoration-none">

                                                Forgot Password?

                                            </a>

                                        </div>

                                        <button

                                            class="btn btn-warning w-100
                                       btn-lg fw-bold">

                                            <i class="bi bi-box-arrow-in-right"></i>

                                            Login

                                        </button>


                                    </form>





                                    <div class="d-flex align-items-center my-4">

                                        <hr class="flex-grow-1" />

                                        <span class="px-3 text-muted">
                                            OR
                                        </span>

                                        <hr class="flex-grow-1" />

                                    </div>



                                    <div class="row g-2">

                                        <div class="col-6">

                                            <button
                                                class="btn btn-outline-dark w-100">

                                                <i class="bi bi-google"></i>
                                                Google

                                            </button>

                                        </div>

                                        <div class="col-6">

                                            <button
                                                class="btn btn-outline-dark w-100">

                                                <i class="bi bi-facebook"></i>
                                                Facebook

                                            </button>

                                        </div>

                                    </div>

                                    <div class="text-center mt-4">

                                        <p>


                                            Don't have an account?

                                            <Link className="text-warning fw-bold
                                           text-decoration-none" to="/register">Create Account</Link>

                                        </p>

                                    </div>

                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </section>


        </>
    )
}
export default Login;