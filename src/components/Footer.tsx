function IconFullscreen() {
  return  (
    <svg viewBox="0 0 24 24" fill="currentColor" className="size-5" aria-hidden>
      <path d="M5 16h3v3h2v-5H5v2zm3-8H5v2h5V5H8v3zm6 11h2v-3h3v-2h-5v5zm2-11V5h-2v5h5V8h-3z" />
    </svg>
  )}

const Footer = () => {
    return(
      <section className='flex flex-col justify-start items-start px-10 pt-15 pb-4 bg-[#292D32]'>
        <span className='text-white font-bold text-[64px] mb-15'>Beyond Adventure.</span>
        <div className="flex flex-row justify-between items-start mb-15">
            <div className="flex flex-col justtify-start items-start mr-30">
                <span className="text-white font-semibold text-[36px] mb-6">Contact Us</span>
                <div className="flex flex-row justify-start items-center gap-2 text-white mb-2">
                    <IconFullscreen/>
                    <span>hello@beyondadventures.com</span>
                </div>
                <div className="flex flex-row justify-start items-center gap-2 text-white mb-2">
                    <IconFullscreen/>
                    <span>+168 99999999, +976 88888888,</span>
                </div>
                <div className="flex flex-row justify-start items-center gap-2 text-white mb-2">
                    <IconFullscreen/>
                    <span>working hours 09:00 AM - 06:00 PM</span>
                </div>
                <div className="flex flex-row justify-start items-start gap-2 text-white mb-2">
                    <IconFullscreen/>
                    <span className="alight-start">Khan Uul district, Ulaanbaatar</span>
                </div>
                     
            </div>

            <div className="flex flex-col justtify-start items-start mr-30">
                <span className="text-white font-semibold text-[36px] mb-6">Get Social</span>
                <div className="flex flex-row justify-start items-center gap-2 text-white mb-2">
                    <IconFullscreen/>
                    <span>The Guild: Mongolian adventure</span>
                </div>
                <div className="flex flex-row justify-start items-center gap-2 text-white mb-2">
                    <IconFullscreen/>
                    <span>the_guild_mongolian_adventure</span>
                </div>
            </div>

            <div className="flex flex-col justtify-start items-start">
                <span className="text-white font-semibold text-[36px] mb-6">Terms of Use</span>
                <div className="flex flex-row justify-start items-center gap-2 text-white mb-2">
                    <span>Terms</span>
                </div>
                <div className="flex flex-row justify-start items-center gap-2 text-white mb-2">
                    <span>Privacy</span>
                </div>
                <div className="flex flex-row justify-start items-center gap-2 text-white mb-2">
                    <span>Cookies</span>
                </div>
                <div className="flex flex-row justify-start items-start gap-2 text-white mb-2">
                    <span className="align-start">Cookie settings</span>
                </div>
            </div>
        </div>

        <div className="flex flex-col justify-center items-center text-white w-full">
            <div className="flex flex-row justify-center items-center gap-1">
                <IconFullscreen/>
                2026 Beyond Adventure LLC, All rights reserved
            </div>   
        </div>

      </section>
    )
}

export default Footer;