import heroImage from '../assets/home_hero_image.png';
import bigLogo from '../assets/big_logo_white.png';
// import questCards from '../assets/quest_cards.png';
import videoSrc from '../assets/TVアニメ『天国大魔境』ノンクレジットオープニング映像 ｜BiSH「innocent arrogance」.mp4';
import StartMenuItem from '../components/StartMenuItem';
import QuestBoardHeader from '../components/QuestBoardHeader';
import VideoPlayer from '../components/VideoPlayer';
import ScheduleItem from '../components/ScheduleItem';
import Button from '../components/Button';
import Footer from '../components/Footer';
import TextGradientScroll from '../components/TextGradientScroll';
import QuestBoard from '../components/QuestBoard';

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

      <TextGradientScroll value="Мянган бээрийн аялал нэг алхамаас эхтэй. Аашахк нэг олигтой юм бичээрэй."/>

      <section className='relative flex flex-col items-center justify-center py-20 bg-[#F5F7FA]'>
        <QuestBoardHeader />
        <QuestBoard />
      </section>

      {/* TODO: screen-full when it's computer screen */}
      <section className="flex justify-center bg-[#292D32] px-4 py-10">
        <VideoPlayer
          src={videoSrc}
          // title="Mongolian land"
          className="max-w-5xl"
        />
      </section>

      {/* TODO: fix max-w issue */}
      <section className='flex flex-col justify-center items-center px-10 py-10 my-15'>
        <table className='max-w-[1100px]'>
          <thead>
            <th>Month</th>
            <th>Tour</th>
          </thead>
          <tbody>
            <td className='min-w-[120px]'>April 2026</td>
            <td>
              <div className='flex flex-col px-10 py-4 max-w-[1000px]'>
                <ScheduleItem isFull={false}/>
                <ScheduleItem isFull={false}/>
              </div>
            </td>
          </tbody>
          <tbody>
            <td className='min-w-[120px]'>April 2026</td>
            <td>
              <div className='flex flex-col px-10 py-4 max-w-[1000px]'>
                <ScheduleItem isFull={true}/>
                <ScheduleItem isFull={false}/>
              </div>
            </td>
          </tbody>
        </table>
        <div className='flex flex-col mt-7 gap-2'>
          <span>Can't find dates you're looking for?</span>
          <Button text='Contact us' variant='primary' onClick={()=>{}} />
        </div>
      </section>

      <Footer/>
    </div>
  );
};

export default Home;