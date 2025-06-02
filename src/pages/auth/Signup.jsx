// ---------------------------------------------------------------- React and Libraries ----------------------------------------------------------------
import { useState } from "react";
import Admin_Signup from "../../components/auth/Admin_Signup";
import User_Signup from "../../components/auth/User_Signup";



// ---------------------------------------------------------------- Component ----------------------------------------------------------------
const Signup = () => {
    const [selectedRole, setSelectedRole] = useState("Admin"); // default to admin
    // ---------------------------------------------------------------- JSX ----------------------------------------------------------------
    return (
        <div className="flex font-Montserrat w-full items-center justify-center px-4 flex-col">
            <h2 className="text-40 font-semibold text-center text-white mb-2">Create Account</h2>
            <p className="text-base text-center text-white mb-6">
                Get access to exclusive features by creating an account
            </p>

            {/* ------------------------- Role Selection ------------------------- */}
            <label className="flex items-center gap-4 text-lg text-white font-medium justify-center mb-4">
                Select Role:
                <label className="flex items-center gap-2">
                    <input
                        type="radio"
                        name="role"
                        value="Admin"
                        checked={selectedRole === "Admin"}
                        onChange={() => setSelectedRole("Admin")}
                        className="w-6 h-6"
                    />
                    Admin
                </label>
                <label className="flex items-center gap-2">
                    <input
                        type="radio"
                        name="role"
                        value="User"
                        checked={selectedRole === "User"}
                        onChange={() => setSelectedRole("User")}
                        className="w-6 h-6"
                    />
                    User
                </label>
            </label>

            {/* ------------------------- Conditional Form ------------------------- */}
            {selectedRole === "Admin" ? <Admin_Signup selectedRole={selectedRole} /> : <User_Signup selectedRole={selectedRole} />}
        </div>
    );
};

export default Signup;
