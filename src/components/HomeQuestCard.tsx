import { Clock, DollarCircle} from 'iconsax-react';
import Button from './Button';

const HomeQuestCard = ({title, description, image}: {title: string, description: string, image: string}) => {
    return(
        <div 
            className="flex flex-row border rounded-[30px] px-[64px] py-[48px] m-5 gap-10 bg-white max-w-[1000px]" 
            style={{boxShadow:'0px 5px 14px 0px rgba(0, 37, 85, 0.08)'}}
        >
            <img className="w-80" src={image} alt={title} />
            <div className='flex flex-col items-end gap-16 justify-end'>
                <div className="flex flex-col justify-start items-start gap-8">
                    <div className='flex flex-col gap-1'>
                        <h3 className="text-left text-h2 text-black">{title}</h3>
                        <div className='flex flex-row gap-4'>
                            <div className='flex flex-row justify-center items-center gap-1'>
                                <Clock size={20} color="#6F9859" variant="Linear" />
                                <span className='text-button'>5-14 Days</span>
                            </div>
                            <div className='w-[2px] h-[24px] bg-[#949494]'></div>
                            <div className='flex flex-row justify-center items-center gap-1'>
                                <DollarCircle size={20} color="#DE8405" variant="Linear" />
                                <span className='text-button'>From 800$ / Per person</span>
                            </div>
                        </div>
                    </div>
                    <p className="text-left text-paragraph-2">{description}</p>
                </div>
                <Button text="Go to Details" variant="primary" onClick={() => {}} />
            </div>
        </div>
    )
}

export default HomeQuestCard;