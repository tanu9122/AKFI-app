import { useState } from "react";
import { Button, InputField } from "../component/UI";
import { INDIAN_STATES_AND_UTS } from "../Services/constants";
import { useNavigate } from "react-router-dom";
export const RegisterScreen: React.FC<{
    data?: any;
    onUpdate?: (d: any) => void
}> = ({  data, onUpdate }) => {
    const [step, setStep] = useState(1);
    
    // Local state for immediate input, then sync to parent
    const navigate=useNavigate();
    const handleChange = (field: string, value: string) => {
        if (onUpdate) onUpdate({ [field]: value });
    };

    

    return (
        <div className="p-8 flex flex-col bg-white">
            <div className="mb-10">
                <h2 className="text-xl font-black text-[#002147] uppercase leading-tight">Player Registration</h2>
                <div className="flex gap-2 mt-4">
                    {[1, 2].map(s => (
                        <div key={s} className={`h-1.5 flex-1 rounded-full ${s <= step ? 'bg-[#F57C00]' : 'bg-gray-100'}`} />
                    ))}
                </div>
            </div>

            {step === 1 ? (
                <div className="space-y-6">
                    <InputField label="Full Name (As per Aadhar)" placeholder="John Doe" />
                    <div className="space-y-1.5">
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">State Association</label>
                        <select className="w-full p-4 border border-gray-200 rounded-xl bg-gray-50 text-sm font-bold text-[#002147] outline-none appearance-none">
                            {INDIAN_STATES_AND_UTS.map(s => <option key={s} value={s}>{s}</option>)}
                        </select>
                    </div>
                    <InputField
                        label="Email Address"
                        placeholder="player@example.com"
                        type="email"
                        value={data?.email || ''}
                        onChange={(e) => handleChange('email', e.target.value)}
                    />
                    <InputField
                        label="Password"
                        placeholder="Min 6 characters"
                        type="password"
                        value={data?.password || ''}
                        onChange={(e) => handleChange('password', e.target.value)}
                    />
                    <Button label="Continue to Payment" onClick={() => setStep(2)} className="w-full mt-4" />
                </div>
            ) : (
                <div className="space-y-6">
                    <div className="bg-orange-50 p-5 rounded-2xl border border-orange-100">
                        <p className="text-[9px] font-black text-orange-800 uppercase mb-1">Registration Fee</p>
                        <p className="text-2xl font-black text-[#002147]">₹ 1,500</p>
                    </div>
                    <Button label="Proceed to Final Steps" variant="secondary" onClick={() => navigate("/register")} className="w-full" />
                    <Button label="Back" variant="ghost" onClick={() => setStep(1)} className="w-full" />
                </div>
            )}
        </div>
    );
};
// export const RegisterPaymentScreen: React.FC<{ onFinish: () => void; data?: any }> = ({ onFinish, data }) => {
//     const [method, setMethod] = useState<PaymentMethod>('UPI');
//     const [loading, setLoading] = useState(false);
//     const [toast, setToast] = useState<{ msg: string; type: 'info' | 'alert' } | null>(null);

//     const handleSubmit = async () => {
//         setLoading(true);
//         // // Supabase Registration
//         // if (IS_SIMULATION_MODE) {
//         //     console.log('Simulation Mode: Bypassing Supabase Registration');
//         //     setToast({ msg: 'Simulated Registration Successful (Demo Mode)', type: 'info' });
//         //     setTimeout(() => onFinish(), 1000);
//         //     return;
//         // }

//         // try {
//         //     const { error } = await supabase.auth.signUp({
//         //         email: data?.email?.trim(),
//         //         password: data?.password?.trim(),
//         //     });

//             if (error) {
//                 if (error.message.toLowerCase().includes('fetch') || error.message.toLowerCase().includes('network')) {
//                     setToast({ msg: 'Simulated Registration Successful (Demo Mode)', type: 'info' });
//                     setTimeout(() => onFinish(), 1000);
//                     return;
//                 }
//                 setToast({ msg: error.message, type: 'alert' });
//                 return;
//             }
//         } catch (err) {
//             console.warn('Supabase Registration failed, falling back to simulation:', err);
//             setToast({ msg: 'Simulated Registration Successful (Demo Mode)', type: 'info' });
//             setTimeout(() => onFinish(), 1000);
//             return;
//         }

//         onFinish();
//     };

//     return (
//         <div className="p-8 flex flex-col bg-white h-full">
//             {toast && <Toast message={toast.msg} type={toast.type} onClose={() => setToast(null)} />}
//             <h2 className="text-xl font-black text-[#002147] uppercase mb-8">Fee Declaration</h2>
//             <div className="space-y-6">
//                 <div className="flex gap-2">
//                     {(['UPI', 'Demand Draft'] as const).map(m => (
//                         <button
//                             key={m}
//                             onClick={() => setMethod(m as PaymentMethod)}
//                             className={`flex-1 py-3.5 rounded-xl text-[10px] font-black uppercase border transition-all ${method === m ? 'bg-[#002147] text-white border-[#002147]' : 'bg-gray-50 text-gray-400 border-gray-100'}`}
//                         >
//                             {m}
//                         </button>
//                     ))}
//                 </div>
//                 <InputField label={method === 'UPI' ? "UTR Number" : "DD Number"} />
//                 <Button label={loading ? "Submitting..." : "Submit Declaration"} onClick={handleSubmit} className="w-full mt-4" />
//                 <p className="text-[8px] text-gray-400 font-bold uppercase text-center leading-relaxed">
//                     Note: All registrations are manually verified by federation officers via the <span className="text-[#002147] font-black">AKFI Admin Portal</span>. Fraudulent entries will lead to lifelong suspension.
//                 </p>
//             </div>
//         </div>
//     );
// };
