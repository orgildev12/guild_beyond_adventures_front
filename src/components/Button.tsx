import { useState } from "react";

const Button = ({ text, variant, onClick }: { text: string, variant: 'primary' | 'secondary', onClick: () => void }) => {
    const [hovered, setHovered] = useState(false);

    return (
        <button
            onClick={onClick}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            style={{ 
            boxShadow: hovered ? '0px 8px 22px 0px rgba(0, 37, 85, 0.18)' : '0px 5px 14px 0px rgba(0, 37, 85, 0.08)',
            transition: 'box-shadow 0.3s ease'
            }}         
            className={`w-fit shrink-0 px-[32px] py-[12px] rounded-lg transition-colors duration-300 font-medium hover:cursor-pointer ${
                variant === 'primary'
                    ? 'bg-[#6F9859] text-white'
                    : 'bg-white text-gray-700'
            }`}
        >
            {text}
        </button>
    );
}

export default Button;