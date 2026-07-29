import ButtonSchedule from "./ButtonSchedule";

const ScheduleItem = ({isFull}: {isFull: boolean}) => {
    return(
        // TODO: give a border, fix rich text issue
        <div className="flex flex-row items-center py-2 justify-between border-bottom border-black">
            <div className="flex flex-col justify-start items-start mr-5">
                <p className='flex flex-row justify-center items-center gap-4'>
                    <span className="font-bold">04.12 - 04.17</span> South Mongolia Gobi Tours to ride camels (5 days)
                </p>
                <span className="text-xs">base price $800 per person</span>
            </div>
            <div className="flex flex-row justify-center items-center gap-6 min-w-[100px]">
                <span className="font-semibold font-manuale">1/6</span>
                {isFull != true ?
                    <ButtonSchedule text="Book now" variant="active" onClick={()=>{}}/>
                    :
                    <ButtonSchedule text="Sold out" variant="disabled" onClick={()=>{}}/>
            }
            </div>
        </div>
    )
}

export default ScheduleItem;