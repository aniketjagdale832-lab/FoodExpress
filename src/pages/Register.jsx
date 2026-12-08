import { useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom'
const Register = () => {

    const navigate = useNavigate();
    const nameRef = useRef();
    const emailRef = useRef();
    const passRef = useRef();
    const cPassRef = useRef();

    function handleSubmit(e) {
        e.preventDefault()
        const name = nameRef.current.value;
        const email = emailRef.current.value;
        const pass = passRef.current.value;
        const cPass = cPassRef.current.value;
        if (pass != cPass) {
            alert("Enter same Password");
            return
        }

        const user = {
            name: name,
            email: email,
            pass: pass,
        }
        const exitingUserData = JSON.parse(localStorage.getItem("users")) || [];

        exitingUserData.push(user)
        localStorage.setItem("users", JSON.stringify(exitingUserData));
        localStorage.setItem("userRegister", "true");
        navigate('/login')



    }

    //     const user ={
    //         name:nameRef.current.value,
    //         email:emailRef.current.value,
    //         pass:passRef.current.value,


    //     }
    //     const exitingUserData = JSON.parse(localStorage.getItem("users")) || [];
    //     console.log(exitingUserData);
    //     exitingUserData.push(user)
    //     console.log(exitingUserData);
    //     localStorage.setItem("users",JSON.stringify(exitingUserData));




    // }
    // function passRegister(){
    //     const pass =passRef.current.value;
    //     const cPass =confirmPassRef.current.value


    //     if(pass === cPass){
    //         alert("Register Successful")
    //         window.location.href='/login'

    //     }else{
    //         alert("Enter Correct Password")
    //     }


    // }



    return (
        <>

            <section class="register-section mt-5">

                <div class="container">

                    <div class="row justify-content-center">

                        <div class="col-12 col-sm-11 col-md-9 col-lg-6 col-xl-5">

                            <div class="card register-card border-0 shadow-lg">

                                <div class="card-body p-4 p-md-5">

                                    <div class="text-center mb-4">

                                        <div class="register-icon">

                                            <i class="bi bi-person-plus-fill"></i>

                                        </div>

                                        <h2 class="fw-bold mt-3">
                                            Create Account
                                        </h2>

                                        <p class="text-muted">
                                            Join FoodExpress and start ordering
                                            delicious food
                                        </p>

                                    </div>

                                    <form onSubmit={handleSubmit}>

                                        <div class="mb-3">

                                            <label class="form-label fw-semibold">
                                                Full Name
                                            </label>

                                            <div class="input-group">

                                                <span class="input-group-text">
                                                    <i class="bi bi-person"></i>
                                                </span>

                                                <input
                                                    type="text"
                                                    class="form-control"
                                                    placeholder="Enter your full name"
                                                    required ref={nameRef} />

                                            </div>

                                        </div>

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

                                        {/* <div class="mb-3">

                                <label class="form-label fw-semibold">
                                    Contact Number
                                </label>

                                <div class="input-group">

                                    <span class="input-group-text">
                                        <i class="bi bi-telephone"></i>
                                    </span>

                                    <input
                                        type="tel"
                                        class="form-control"
                                        placeholder="Enter your mobile number"
                                        maxlength="10"
                                        required />

                                </div>

                            </div> */}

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
                                                    placeholder="Create a password"
                                                    required ref={passRef} />

                                                <button
                                                    type="button"
                                                    class="btn btn-outline-secondary">

                                                    <i class="bi bi-eye"></i>

                                                </button>

                                            </div>

                                            <small class="text-muted">
                                                Use at least 6 characters
                                            </small>

                                        </div>

                                        <div class="mb-3">

                                            <label class="form-label fw-semibold">
                                                Confirm Password
                                            </label>

                                            <div class="input-group">

                                                <span class="input-group-text">
                                                    <i class="bi bi-lock-fill"></i>
                                                </span>

                                                <input
                                                    type="password"
                                                    class="form-control"
                                                    placeholder="Confirm your password"
                                                    required ref={cPassRef} />

                                            </div>

                                        </div>

                                        <div class="form-check mb-4">

                                            <input
                                                class="form-check-input"
                                                type="checkbox"
                                                id="terms"
                                                required />

                                            <label
                                                class="form-check-label"
                                                for="terms">

                                                I agree to the
                                                <a href="#"
                                                    class="text-warning fw-bold
                                              text-decoration-none">
                                                    Terms & Conditions
                                                </a>

                                            </label>

                                        </div>

                                        <button
                                            class="btn btn-warning
                                       btn-lg w-100 fw-bold">

                                            <i class="bi bi-person-plus"></i>

                                            Create Account

                                        </button>

                                    </form>

                                    <div class="text-center mt-4">

                                        <p class="mb-0">

                                            Already have an account?
                                            <Link to="/login" class="text-warning fw-bold
                                           text-decoration-none">Login</Link>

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
export default Register;