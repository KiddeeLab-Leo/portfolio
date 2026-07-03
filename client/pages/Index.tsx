import { useRef, useState } from "react";

export default function Index() {
  const workRef = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLDivElement>(null);
  const [form, setForm] = useState({ message: "", name: "", email: "" });

  const scrollToWork = () => workRef.current?.scrollIntoView({ behavior: "smooth" });
  const scrollToContact = () => contactRef.current?.scrollIntoView({ behavior: "smooth" });

  return (
    <div className="min-h-screen bg-[#F1F1F1] font-poppins overflow-x-hidden">

      {/* ── Navbar ── */}
      <nav className="fixed top-0 left-0 right-0 z-50 h-20 bg-[rgba(217,217,217,0.20)] backdrop-blur-sm rounded-b-[10px]">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-12 h-full flex items-center">
          <span className="font-semibold text-2xl text-black tracking-tight">Lucas</span>
        </div>
      </nav>

      {/* ── Hero Section ── */}
      <section className="relative pt-24 pb-16 overflow-hidden">
        {/* Decorative blurs */}
        <div
          className="pointer-events-none absolute rounded-full"
          style={{ width: 327, height: 315, left: -110, top: 420, background: "#FFEEB9", filter: "blur(182px)", opacity: 0.8 }}
        />
        <div
          className="pointer-events-none absolute rounded-full hidden lg:block"
          style={{ width: 368, height: 309, right: -50, top: 180, background: "#FFB956", filter: "blur(182px)", opacity: 0.7 }}
        />

        <div className="max-w-[1280px] mx-auto px-6 sm:px-12">
          {/* Badge row */}
          <div className="flex flex-wrap items-center gap-4 mb-8">
            <div className="bg-[#FFDC71] px-4 py-2.5">
              <span className="font-medium text-base sm:text-xl lg:text-2xl text-black leading-none">
                OPEN TO INTERNSHIPS
              </span>
            </div>
            <span className="font-light text-base sm:text-xl lg:text-2xl text-black">- 2026</span>
          </div>

          {/* Hero layout: text left, portrait right */}
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-10 lg:gap-6">
            {/* Left content */}
            <div className="flex-1 min-w-0">
              <h1
                className="font-normal leading-[100%] mb-6 text-[clamp(52px,8vw,96px)]"
                style={{ lineHeight: "100%" }}
              >
                <span className="text-black">Hi, I'm</span>
                <br />
                <span className="text-[#FF9500]">Lucas</span>
                <br />
                <span className="text-black">Alexander</span>
              </h1>

              <p className="font-light text-base sm:text-lg lg:text-2xl text-black max-w-2xl mb-10 leading-snug">
                UI/UX Student at AU. I design experiences that look great, feel
                consistent, and reflect your brand's identity, vision, and mission.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-wrap items-center gap-4">
                <button
                  onClick={scrollToContact}
                  className="flex items-center gap-2.5 px-4 py-2 rounded-full bg-[rgba(248,248,248,0.80)] text-black font-normal text-base sm:text-lg lg:text-2xl leading-none hover:bg-[rgba(248,248,248,1)] transition-colors"
                >
                  Get in touch
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M3 5H21V17C21 18.1046 20.1046 19 19 19H5C3.89543 19 3 18.1046 3 17V5Z" stroke="#292929" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M3 5L12 14L21 5" stroke="#292929" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>

                <button
                  onClick={scrollToWork}
                  className="flex items-center gap-1.5 pl-4 pr-2 py-2 rounded-full bg-[rgba(255,220,113,0.80)] text-black font-normal text-base sm:text-lg lg:text-2xl leading-none hover:bg-[rgba(255,220,113,1)] transition-colors"
                >
                  See my work
                  <span className="flex items-center justify-center w-6 h-6">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M10 17L15 12" stroke="#292929" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M15 12L10 7" stroke="#292929" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </span>
                </button>
              </div>
            </div>

            {/* Right - Portrait */}
            <div className="relative flex-shrink-0 self-start mx-auto lg:mx-0" style={{ width: 280, height: 390 }}>
              {/* Black border frame offset */}
              <div className="absolute border-[3px] border-black" style={{ width: 245, height: 365, left: 28, top: 0 }} />
              <img
                src="https://api.builder.io/api/v1/image/assets/TEMP/e3ceb0839d2d836c7439843a2c90375de43f1d8a?width=556"
                alt="Lucas Alexander"
                className="absolute object-cover"
                style={{ width: 245, height: 358, left: 35, top: 7 }}
              />
              {/* Badge */}
              <div
                className="absolute bg-[#FFDC71] px-3 py-2 flex items-center justify-center"
                style={{ left: 0, top: 305, transform: "rotate(-9.237deg)", whiteSpace: "nowrap" }}
              >
                <span className="font-playball text-xl sm:text-2xl text-black leading-none">
                  designer + student
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="hidden lg:flex absolute items-center gap-3" style={{ right: 48, bottom: 40 }}>
          <span className="font-extralight text-2xl text-black">Scroll</span>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M19 12L12 19L5 12M12 19L12 5" stroke="#292929" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </section>

      {/* ── Selected Work ── */}
      <section ref={workRef} className="max-w-[1280px] mx-auto px-6 sm:px-12 py-16">
        <p className="font-light text-base sm:text-xl lg:text-2xl text-black mb-2">SELECTED WORK</p>
        <h2 className="font-normal text-[clamp(32px,4vw,55px)] text-black mb-8">What I've made.</h2>

        {/* Bento Grid */}
        <div className="flex flex-col gap-6">
          {/* Row 1 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="rounded-[20px] bg-[#E9E9E9] overflow-hidden aspect-[3/2] relative">
              <img
                src="https://api.builder.io/api/v1/image/assets/TEMP/a1c7bec71fe56e2784cdcd12b464b02c89432a92?width=1192"
                alt="MOZZA project"
                className="w-full h-full object-cover object-center"
              />
            </div>
            <div className="rounded-[20px] bg-[#E9E9E9] overflow-hidden aspect-[3/2] relative">
              <img
                src="https://api.builder.io/api/v1/image/assets/TEMP/fab1b536dd83b8ae20fffbbabd8087eba7583434?width=1074"
                alt="Quizzy Web App UI"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>

          {/* Row 2 */}
          <div className="grid grid-cols-1 sm:grid-cols-5 gap-6">
            <div className="sm:col-span-2 rounded-[20px] bg-[#E9E9E9] overflow-hidden aspect-[3/2] sm:aspect-auto relative" style={{ minHeight: 220 }}>
              <img
                src="https://api.builder.io/api/v1/image/assets/TEMP/3216145c3a1ba319f8f98927673633fff5a5b4d5?width=1162"
                alt="Bike App"
                className="w-full h-full object-cover object-center absolute inset-0"
              />
            </div>
            <div className="sm:col-span-3 rounded-[20px] bg-[#E9E9E9] overflow-hidden aspect-[3/2] sm:aspect-auto relative" style={{ minHeight: 220 }}>
              <img
                src="https://api.builder.io/api/v1/image/assets/TEMP/6e5777a717753bb2833c450998d86294f808e58f?width=1562"
                alt="Household Furniture App UI Kit"
                className="w-full h-full object-cover object-center absolute inset-0"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── About Me ── */}
      <section className="relative max-w-[1280px] mx-auto px-6 sm:px-12 py-16 overflow-hidden">
        {/* Blurs */}
        <div
          className="pointer-events-none absolute rounded-full"
          style={{ width: 258, height: 217, left: -163, top: 200, background: "#FFC7CC", filter: "blur(182px)", opacity: 0.7 }}
        />
        <div
          className="pointer-events-none absolute rounded-full"
          style={{ width: 327, height: 315, left: -80, top: 350, background: "#F9D8A3", filter: "blur(182px)", opacity: 0.6 }}
        />

        <h2 className="font-normal text-[clamp(32px,4vw,55px)] text-black mb-8">About Me</h2>

        <div className="flex flex-col lg:flex-row items-start gap-10 lg:gap-16 mb-10">
          {/* Left text */}
          <div className="flex-1 min-w-0">
            <h3
              className="font-normal text-[clamp(28px,3.5vw,52px)] text-[#FF4848] mb-6 leading-[110%]"
            >
              Customized Solutions that fit your Business Needs
            </h3>
            <p className="font-light text-base sm:text-lg lg:text-[22px] text-black leading-normal max-w-[580px]">
              As an AU student, I have a strong understanding of business
              processes, enabling me to develop impactful solutions that align
              seamlessly with your organization's standard operating procedures.
            </p>
          </div>

          {/* Right photo */}
          <div className="flex-shrink-0 w-full lg:w-[480px]">
            <img
              src="https://api.builder.io/api/v1/image/assets/TEMP/3f6980b17fc2324d5c06f5cfe479cf57f155fa60?width=1160"
              alt="Design workspace"
              className="w-full rounded-[20px] object-cover aspect-[3/2]"
            />
          </div>
        </div>

        {/* CTA */}
        <button
          onClick={scrollToContact}
          className="flex items-center gap-2.5 px-4 py-2 rounded-full bg-[rgba(248,248,248,0.80)] text-black font-normal text-base sm:text-lg lg:text-2xl leading-none hover:bg-white transition-colors mb-14"
        >
          Get in touch
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M3 5H21V17C21 18.1046 20.1046 19 19 19H5C3.89543 19 3 18.1046 3 17V5Z" stroke="#292929" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M3 5L12 14L21 5" stroke="#292929" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>

        {/* Trusted by clients */}
        <div>
          <p className="font-light text-base sm:text-[22px] text-[#FF4848] mb-6">Trusted by Clients</p>
          <div className="flex flex-wrap items-center justify-between gap-4">
            {/* DoorDash-like */}
            <svg width="80" height="80" viewBox="0 0 125 125" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path fillRule="evenodd" clipRule="evenodd" d="M37.5 43.5L68.4524 81.5952C78.9721 81.5952 87.5 73.0673 87.5 62.5476C87.5 52.0279 78.9721 43.5 68.4524 43.5H37.5ZM70.5899 76.6745C77.4657 75.6429 82.7381 69.711 82.7381 62.5476C82.7381 54.6578 76.3422 48.2619 68.4524 48.2619H60.615C64.0082 52.053 66.0714 57.0594 66.0714 62.5476C66.0714 65.0296 65.6486 67.4156 64.8707 69.6356L70.5899 76.6745ZM61.1266 65.0274C61.2471 64.2187 61.3095 63.3907 61.3095 62.5476C61.3095 56.4849 58.0724 51.1783 53.2323 48.2619H47.5046L61.1266 65.0274Z" fill="black"/>
            </svg>
            {/* Flow */}
            <svg width="80" height="80" viewBox="0 0 125 125" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M37.5 63.4739C37.5324 71.5281 44.0942 78.1286 52.1551 78.1286C60.2359 78.1286 66.8097 71.5547 66.8097 63.4739V61.4051C66.8097 58.0777 69.517 55.3705 72.8444 55.3705C76.1722 55.3705 78.8791 58.0777 78.8791 61.4051C78.8791 62.3572 79.6511 63.1293 80.6032 63.1293H85.7758C86.7284 63.1293 87.5 62.3572 87.5 61.4051C87.5 53.3244 80.9261 46.75 72.8449 46.75C64.7641 46.75 58.1898 53.3244 58.1898 61.4051V63.4739C58.1898 66.8018 55.4825 69.5081 52.1556 69.5081C48.8282 69.5081 46.1209 66.8018 46.1209 63.4739C46.1209 62.5218 45.3489 61.7498 44.3968 61.7498H39.2242C38.2721 61.7502 37.5 62.5218 37.5 63.4739Z" fill="black"/>
            </svg>
            {/* Hourglass */}
            <svg width="80" height="80" viewBox="0 0 125 125" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M67.5 62.5L77.5 42.5L75 37.5H50L47.5 42.5L65 77.5H60H70L55 47.5H65M75 37.5L65 57.5M47.5 42.5H67.5L62.5 52.5L60 47.5M47.5 42.5L60 67.5L50 87.5M60 47.5L70 67.5M57.5 62.5L47.5 82.5L50 87.5H75L77.5 82.5L60 47.5M55 47.5L65 67.5M77.5 82.5H57.5L62.5 72.5" stroke="black" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            {/* Eye */}
            <svg width="80" height="80" viewBox="0 0 125 125" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M45.1923 62.4808C56.7308 47.0962 68.2692 47.0962 79.8077 62.4808M45.1923 62.4808C56.7308 77.8654 68.2692 77.8654 79.8077 62.4808M45.1923 62.4808L41.3462 58.6346C55.4487 43.25 68.9103 43.25 81.7308 58.6346L87.5 66.3269M79.8077 62.4808L83.6538 66.3269C69.5513 81.7115 56.0897 81.7115 43.2692 66.3269L37.5 58.6346M87.5 66.3269V58.6346C70.8333 38.1218 54.1667 38.1218 37.5 58.6346V66.3269C54.1667 86.8397 70.8333 86.8397 87.5 66.3269Z" stroke="black" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            {/* Cursive P */}
            <svg width="80" height="80" viewBox="0 0 125 125" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M52.0833 45.8333V70.8333M52.0833 45.8333H64.5833C66.7935 45.8333 68.9131 46.7113 70.4759 48.2741C72.0387 49.8369 72.9167 51.9565 72.9167 54.1667C72.9167 56.3768 72.0387 58.4964 70.4759 60.0592C68.9131 61.622 66.7935 62.5 64.5833 62.5H52.0833V45.8333ZM52.0833 70.8333C49.8732 70.8333 47.7536 71.7113 46.1908 73.2741C44.628 74.8369 43.75 76.9565 43.75 79.1667M52.0833 70.8333H68.75C72.0652 70.8333 75.2446 69.0774 77.5888 65.9518C79.933 62.8262 81.25 58.5869 81.25 54.1667C81.25 49.7464 79.933 45.5072 77.5888 42.3816C75.2446 39.2559 72.0652 37.5 68.75 37.5H43.75V79.1667M43.75 79.1667C43.75 81.3768 44.628 83.4964 46.1908 85.0592C47.7536 86.622 49.8732 87.5 52.0833 87.5V75" stroke="black" strokeWidth="2.5" strokeLinecap="square" strokeLinejoin="round"/>
            </svg>
            {/* M / Bowtie */}
            <svg width="80" height="80" viewBox="0 0 125 125" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M66.6667 66.6667L83.3333 75L87.5 72.9167L87.5 52.0833L83.3333 50L62.5 60.4167L41.6667 50L37.5 52.0833L37.5 72.9167L41.6667 75L58.3333 66.6667M87.5 72.9167L70.8333 64.5833M83.3333 50L83.3333 66.6667L75 62.5L79.1667 60.4167L62.5 68.75L45.8333 60.4167L50 62.5L41.6667 66.6667L41.6667 50M79.1667 64.5833L79.1667 56.25L62.5 64.5833L45.8333 56.25L45.8333 64.5833M37.5 72.9167L54.1667 64.5833" stroke="black" strokeWidth="1.25" strokeLinejoin="round"/>
            </svg>
            {/* N */}
            <svg width="80" height="80" viewBox="0 0 125 125" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M52.8846 62.5769V85.6538H37.5V39.5H45.1923M52.8846 85.6538H45.1923V51.0385L68.2692 85.6538H75.9615M45.1923 39.5L75.9615 85.6538M45.1923 39.5H52.8846L79.8077 77.9615V39.5M75.9615 85.6538H87.5V39.5H79.8077M79.8077 39.5H72.1154V66.9359" stroke="black" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            {/* Circle */}
            <svg width="80" height="80" viewBox="0 0 125 125" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M53.125 50C42.7083 58.3333 41.6667 69.7917 50 84.375M71.875 75C82.2917 66.6667 83.3333 55.4326 75 40.8493M62.5 37.5C55.8696 37.5 49.5107 40.1339 44.8223 44.8223C40.1339 49.5107 37.5 55.8696 37.5 62.5C37.5 69.1304 40.1339 75.4893 44.8223 80.1777C49.5107 84.8661 55.8696 87.5 62.5 87.5C69.1304 87.5 75.4893 84.8661 80.1777 80.1777C84.8661 75.4893 87.5 69.1304 87.5 62.5C87.5 55.8696 84.8661 49.5107 80.1777 44.8223C75.4893 40.1339 69.1304 37.5 62.5 37.5ZM62.5 46.875C58.356 46.875 54.3817 48.5212 51.4515 51.4515C48.5212 54.3817 46.875 58.356 46.875 62.5C46.875 66.644 48.5212 70.6183 51.4515 73.5485C54.3817 76.4788 58.356 78.125 62.5 78.125C66.644 78.125 70.6183 76.4788 73.5485 73.5485C76.4788 70.6183 78.125 66.644 78.125 62.5C78.125 58.356 76.4788 54.3817 73.5485 51.4515C70.6183 48.5212 66.644 46.875 62.5 46.875Z" stroke="black" strokeWidth="2.5" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>
      </section>

      {/* ── Contact / Say Hello ── */}
      <section ref={contactRef} className="relative overflow-hidden py-20">
        {/* Blurs */}
        <div
          className="pointer-events-none absolute rounded-full"
          style={{ width: 327, height: 315, right: 0, top: 100, background: "#F388FF", filter: "blur(182px)", opacity: 0.5 }}
        />
        <div
          className="pointer-events-none absolute rounded-full"
          style={{ width: 206, height: 198, left: -57, bottom: 0, background: "#FF88CB", filter: "blur(182px)", opacity: 0.5 }}
        />

        <div className="max-w-[1280px] mx-auto px-6 sm:px-12">
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">

            {/* Left — contact info */}
            <div className="flex-1 min-w-0">
              <p className="font-light text-base sm:text-2xl text-[#6C6C6C] mb-3">SAY HELLO</p>
              <h2 className="font-normal text-[clamp(28px,3.5vw,40px)] text-black mb-6 leading-snug">
                Let me help you<br />solve your Problem.
              </h2>
              <p className="font-light text-sm sm:text-lg text-black mb-10 max-w-[500px] leading-relaxed">
                Whether it's an internship, a collab, customized project,
                feedback on my work, or just a design conversation —{" "}
                I'd love to hear from you.
              </p>

              <div className="flex flex-col gap-5">
                {/* Email */}
                <div className="flex items-center gap-4">
                  <svg width="39" height="39" viewBox="0 0 39 39" fill="none" xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0">
                    <path d="M4.80005 8H33.6V27.2C33.6 28.9673 32.1674 30.4 30.4 30.4H8.00005C6.23274 30.4 4.80005 28.9673 4.80005 27.2V8Z" stroke="#292929" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M4.80005 8L19.2 22.4L33.6 8" stroke="#292929" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  <span className="font-light text-base sm:text-[22px] text-black">lucas@design.com</span>
                </div>
                {/* Phone */}
                <div className="flex items-center gap-4">
                  <svg width="39" height="39" viewBox="0 0 39 39" fill="none" xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0">
                    <path d="M25.6647 31.2101C16.6165 28.9066 9.49341 21.7835 7.18991 12.7352C6.31788 9.30988 9.26535 6.4 12.8 6.4H14.4C15.2836 6.4 15.9916 7.11812 16.0787 7.99747C16.226 9.48314 16.5765 10.909 17.102 12.247L14.6712 14.6779C16.5632 18.6315 19.7684 21.8368 23.7221 23.7288L26.153 21.298C27.4909 21.8235 28.9168 22.174 30.4025 22.3212C31.2819 22.4084 32 23.1163 32 24V25.6C32 29.1346 29.0901 32.0821 25.6647 31.2101Z" stroke="#292929" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  <span className="font-light text-base sm:text-[22px] text-black">+66 412-345-6789</span>
                </div>
                {/* Social */}
                <div className="flex items-center gap-4">
                  <svg width="39" height="39" viewBox="0 0 55 55" fill="none" xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0" style={{ transform: "rotate(-42.782deg)" }}>
                    <path d="M18.9122 34.7397L12.2942 29.0115C10.3998 27.3718 11.0393 24.2896 13.4296 23.5389L33.6047 17.2027C36.1807 16.3937 38.539 18.9421 37.5331 21.4478L29.6553 41.0723C28.7219 43.3973 25.5995 43.7965 24.1113 41.781L18.9122 34.7397ZM18.9122 34.7397L27.1324 27.1326" stroke="#292929" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  <span className="font-light text-base sm:text-[22px] text-black">@lucas_design</span>
                </div>
              </div>
            </div>

            {/* Right — form */}
            <div className="flex-1 min-w-0">
              <h2 className="font-normal text-[clamp(28px,3.5vw,55px)] text-[#FF9500] mb-8 leading-tight">
                Leave your message
              </h2>

              <form
                className="flex flex-col gap-6"
                onSubmit={(e) => e.preventDefault()}
              >
                {/* Message */}
                <div className="flex flex-col gap-2">
                  <label className="font-normal text-base text-black">Message</label>
                  <textarea
                    className="w-full h-[160px] p-3 rounded-[10px] bg-[rgba(255,250,239,0.20)] border border-white/30 text-black font-normal text-base resize-none placeholder-[#D7D7D7] focus:outline-none focus:border-[#FFDC71] transition-colors"
                    placeholder="Hey Lucas, I saw your MOZZA project and ..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                  />
                </div>

                {/* Name */}
                <div className="flex flex-col gap-2">
                  <label className="font-normal text-base text-black">Your Name</label>
                  <input
                    type="text"
                    className="w-full h-11 px-3 rounded-[10px] bg-[rgba(255,250,239,0.20)] border border-white/30 text-black font-normal text-base placeholder-[#D7D7D7] focus:outline-none focus:border-[#FFDC71] transition-colors"
                    placeholder="John Doe"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                </div>

                {/* Email */}
                <div className="flex flex-col gap-2">
                  <label className="font-normal text-base text-black">Your Email</label>
                  <input
                    type="email"
                    className="w-full h-11 px-3 rounded-[10px] bg-[rgba(255,250,239,0.20)] border border-white/30 text-black font-normal text-base placeholder-[#D7D7D7] focus:outline-none focus:border-[#FFDC71] transition-colors"
                    placeholder="johndoe@example.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                </div>

                {/* Send button */}
                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="flex items-center gap-3 pl-6 pr-2 py-2 rounded-full bg-[rgba(255,220,113,0.80)] text-black font-normal text-base sm:text-2xl leading-none hover:bg-[#FFDC71] transition-colors"
                  >
                    Send
                    <span className="flex items-center justify-center w-6 h-6">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M3 5H21V17C21 18.1046 20.1046 19 19 19H5C3.89543 19 3 18.1046 3 17V5Z" stroke="#292929" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M3 5L12 14L21 5" stroke="#292929" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
