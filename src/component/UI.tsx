export const InputField: React.FC<{
    label: string;
    type?: string;
    placeholder?: string;
    value?: string;
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
    className?: string;
    autoComplete?: string;
}> = ({ label, type = 'text', placeholder, value, onChange, className, autoComplete }) => (
    // UI improvement: accessibility and clean input design
    <div className={`space-y-1.5 ${className}`}>
        <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.1em] ml-1">{label}</label>
        <input
            type={type}
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            autoComplete={autoComplete}
            className="w-full p-4 border border-gray-200 rounded-xl bg-gray-50 text-sm font-bold text-[#002147] outline-none te focus:shadow-sm transition-all focus:outline-none focus:ring-2 focus:ring-blue-100"
        />
    </div>
);

export const Button: React.FC<{
    label: string;
    onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
    type?: "button" | "submit" | "reset";
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
    className?: string;
    disabled?: boolean;
}> = ({ label, onClick, type = "button", variant = 'primary', className, disabled }) => {
    // UI improvement: official prominence and spacing
    const baseStyle = "py-4 px-8 rounded-xl font-black text-center transition-all active:scale-[0.97] disabled:opacity-50 tracking-[0.05em] text-[11px] uppercase shadow-sm border border-transparent ";
    const variants = {
        primary: "bg-[#002147] text-white hover:bg-[#001833]",
        secondary: "bg-[#F57C00] text-white hover:bg-[#E67300]",
        outline: "border-[#002147] text-[#002147] bg-transparent hover:bg-gray-50",
        ghost: "text-gray-400 hover:text-[#002147] bg-transparent",
        danger: "bg-red-50 text-red-600 border-red-100 hover:bg-red-100"
    };
    return (
        <button type={type} onClick={onClick} className={`${baseStyle} ${variants[variant]} ${className}`} disabled={disabled}>
            {label}
        </button>
    );
};

