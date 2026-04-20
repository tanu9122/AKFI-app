import React,{ useState } from "react"
import { useNavigate } from "react-router-dom"
import axios from "axios"
import logo from "../assets/logo.png"
import { InputField, Button } from "../component/UI.tsx"

export const LoginScreen: React.FC = () => {
   const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

    const handleSignIn = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const newErrors: { email?: string; password?: string } = {};
        if (!email.trim()) newErrors.email = 'Email number is required';
        if (!password.trim()) newErrors.password = 'Password is required';
console.log("form submitted",email,password)
       
        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        } 
        try{
            const res=await axios.post("http://localhost:3000/api/login",{
                email,
                password
            },)
            console.log(res.data);
            if(res.data.success){
            navigate("/dashboard");}

        }
        catch(error){
            console.log(error);
        } 
    }   
    const handleForgot = () => {
        // setToast({ msg: 'Please contact your State Association for recovery.', type: 'info' });
    };     
    
    // if (error) {
            //     // If we get a network error even if not explicitly in simulation mode, fallback
            //     if (error.message.toLowerCase().includes('fetch') || error.message.toLowerCase().includes('network')) {
            //         setToast({ msg: 'Simulated Login Successful (Demo Mode)', type: 'info' });
            //         setTimeout(() => onLogin(), 1000);
            //         return;
            //     }
            //     setToast({ msg: error.message, type: 'alert' });
            //     return;
            // }
    
            return(
        <>
        <form onSubmit={handleSignIn}>
 <div className="p-8 flex flex-col items-stretch bg-white h-full">
            {/* {toast && <Toast message={toast.msg} type={toast.type} onClose={() => setToast(null)} />} */}

            <div className="mb-12 text-center">
                <img src={logo} className="w-38  h-20  mx-auto mb-4 object-contain "  alt="AKFI" />
                <h2 className="text-xl font-bold text-[#002147] uppercase">Sign In</h2>
                <p className="text-[9px] text-gray-400 font-bold uppercase mt-2 tracking-widest">AKFI Official Player Access</p>
            </div>

            <div className="space-y-6">
                <div className="space-y-1">
                    <InputField
                        label="Email Address"
                        placeholder="player@example.com"
                        type="email"
                        value={email}
                        onChange={(e) => {
                            setEmail(e.target.value);
                            if (errors.email) setErrors({ ...errors, email: undefined });
                        }}
                    />
                    {errors.email && <p className="text-[10px] text-red-500 font-bold uppercase ml-1">{errors.email}</p>}
                </div>

                <div className="space-y-1">
                    <InputField
                        label="Password"
                        type="password"
                        placeholder="••••••••"
                        value={password}
                        onChange={(e) => {
                            setPassword(e.target.value);
                            if (errors.password) setErrors({ ...errors, password: undefined });
                        }}
                    />
                    {errors.password && <p className="text-[10px] text-red-500 font-bold uppercase ml-1">{errors.password}</p>}
                </div>

                <Button label="Access Player Portal" type="submit" className="w-full mt-4 shadow-lg shadow-[#002147]/20" />

                <div className="bg-gray-50 border border-gray-100 p-4 rounded-xl mt-4">
                    <p className="text-[10px] text-gray-400 font-medium leading-relaxed uppercase">
                        Administrative actions for verification and record management are strictly performed via the <span className="text-[#002147] font-black">Official AKFI Web Portal</span>.
                    </p>
                </div>

                <div className="flex items-center justify-between mt-8">
                    <button onClick={handleForgot} className="text-[10px] font-bold text-gray-400 uppercase">Forgot Password?</button>
                    <button onClick={() => navigate("/register")} className="text-[10px] font-bold text-[#F57C00] uppercase">Register Profile</button>
                </div>
            </div>
        </div>
    


</form>

        </>
    )
}


export default LoginScreen