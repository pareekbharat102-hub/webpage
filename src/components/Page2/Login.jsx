import React from 'react';


const Login = () => {
    return (
        <div className="min-h-screen flex items-center justify-center bg-[#0b0b0d] text-white">
            <form className="w-96 bg-[#121216] p-8 rounded-2xl shadow-lg space-y-6">

                <h2 className="text-2xl font-semibold text-center">
                    Login
                </h2>

                <div className="space-y-2">
                    <label className="text-sm text-white/70">Name</label>
                    <input
                        type="text"
                        placeholder="Enter your name"
                        className="w-full px-4 py-2 rounded-md bg-black border border-white/20 focus:outline-none"
                    />
                </div>

                <div className="space-y-2">
                    <label className="text-sm text-white/70">Password</label>
                    <input
                        type="password"
                        placeholder="Enter your password"
                        className="w-full px-4 py-2 rounded-md bg-black border border-white/20 focus:outline-none"
                    />
                </div>

                <button
                    type="submit"
                    className="w-full py-2 rounded-md bg-white text-black font-medium hover:bg-white/90 transition"
                >
                    Login
                </button>

                <p className="text-center text-sm text-white/60">
                    Don’t have an account? <span className="underline cursor-pointer">Sign Up</span>
                </p>

            </form>
        </div>
    );
};

export default Login;
