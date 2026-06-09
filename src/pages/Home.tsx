import heroImage from '../assets/home_hero_image.png';
import bigLogo from '../assets/big_logo_white.png';
import questCards from '../assets/quest_cards.png';
import StartMenuItem from '../components/StartMenuItem';
import QuestBoardHeader from '../components/QuestBoardHeader';

const Home = () => {
  return (

    
    <div className="flex flex-col w-full">
      <section className="relative h-screen w-full">
        <img
            className="absolute h-screen w-full object-cover top-0 left-0 -z-10"
            src={heroImage}
            alt="Hero img"
        />
        <div className="absolute z-10 bg-black opacity-60 h-screen w-full"></div>
        <div className='absolute z-20 h-screen w-full flex items-center justify-center py-20'>
            <div className='flex flex-col h-[70vh] items-center justify-between px-10'>
                <img className='h-[25vh] mb-20' src={bigLogo} alt="Big Logo" />
                <StartMenuItem />
                <div className='flex flex-col gap-4 mt-15'>
                    <p className="font-manuale text-lg text-gray-300 mx-20 max-w-200">We’re travel agency that puts you all around Mongolia. To make your travel more meaningful, we prepared some interesting quests.</p>
                    <p className="font-manuale text-gray-300 mb-4">-- Press "Start" or Scroll down to continue --</p>
                </div>
            </div>
        </div>
      </section>


      <section className='relative flex flex-col items-center justify-center py-20 bg-[#F5F7FA]'>
        <QuestBoardHeader />
        <div className='mt-15 px-10'>
            <img className='max-w-250 w-full' src={questCards} alt="Quest Cards" />
        </div>
      </section>



    </div>
  );
};

export default Home;