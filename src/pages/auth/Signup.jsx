// ---------------------------------------------------------------- React and Libraries ----------------------------------------------------------------
import { useState } from "react";
import Admin_Signup from "../../components/auth/Admin_Signup";
import User_Signup from "../../components/auth/User_Signup";



// ---------------------------------------------------------------- Component ----------------------------------------------------------------
const Signup = () => {
    const [selectedRole, setSelectedRole] = useState("admin"); // default to admin
// console.log("-----------", selectedRole)
    // ---------------------------------------------------------------- JSX ----------------------------------------------------------------
    return (
        <div className="flex font-Montserrat w-full items-center justify-center px-4 flex-col">
            <h2 className="mobile:text-[18px] tablet:text-[24px] laptop:text-[40px] font-semibold text-center text-white mb-2">Create Account</h2>
            <p className="mobile:text-[14px] tablet:text-[16px] text-center text-white mb-6">
                Get access to exclusive features by creating an account
            </p>

            {/* ------------------------- Role Selection ------------------------- */}
           <label className=" flex gap-4 text-[clamp(16px,2.5vw,18px)] text-white font-medium mb-6">
                Select Role:
                <label className="flex items-center gap-2 text-[clamp(16px,2.5vw,18px)]">
                    <input
                        type="radio"
                        name="role"
                        value="admin"
                        checked={selectedRole === "admin"}
                        onChange={() => setSelectedRole("admin")}
                        className="w-6 h-6"
                    />
                    Admin
                </label>
                <label className="flex items-center gap-2 text-[clamp(16px,2.5vw,18px)]">
                    <input
                        type="radio"
                        name="role"
                        value="user"
                        checked={selectedRole === "user"}
                        onChange={() => setSelectedRole("user")}
                        className="w-6 h-6"
                    />
                    User
                </label>
            </label>

            {/* ------------------------- Conditional Form ------------------------- */}
            {selectedRole === "admin" ? <Admin_Signup selectedRole={selectedRole} /> : <User_Signup selectedRole={selectedRole} />}
        </div>
    );
};

export default Signup;
