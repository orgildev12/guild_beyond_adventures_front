import { useState } from "react";

const ButtonSchedule = ({ text, variant, onClick }: { text: string, variant: 'active' | 'disabled', onClick: () => void }) => {
    const [hovered, setHovered] = useState(false);
    const isActive = variant == 'active'
    return (
        <button
            onClick={onClick}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            style={{
                boxShadow: isActive && hovered ? '0px 8px 22px 0px rgba(0, 37, 85, 0.16)' : '0px 5px 14px 0px rgba(0, 37, 85, 0.08)',
                transition: 'box-shadow 0.1s ease'
            }}
                   
                    
            className={`px-[10px] py-[12px] min-w-[100px] rounded-lg transition-colors duration-300 font-medium 
                ${
                    variant === 'active'
                     ? 'bg-[#52546E] text-white'
                     : 'bg-black/30 text-white'
                }
                ${
                    isActive ? 'hover:cursor-pointer' : ''
                }`
            }
        >
            {text}
        </button>
    );
}

export default ButtonSchedule;