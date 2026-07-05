import { useRef } from "react";
import Card from "../components/Card";
import CopyEmailButton from "../components/CopyEmailButton";
import { Frameworks } from "../components/FrameWorks";

const About = () => {
  const grid2Container = useRef();

  return (
    <section className="c-space section-spacing" id="about">
      <h2 className="text-heading">About Me</h2>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-6 md:auto-rows-[18rem] mt-12">

        {/* Grid 1 */}

        <div className="flex items-end grid-default-color grid-1">
          <img
            src="assets/coding-pov.png"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover opacity-50 sm:opacity-100 scale-[1.6] sm:scale-100"
            style={{ objectFit: "cover" }}
          />

          <div className="z-10">
            <p className="text-lg sm:text-xl mt-2 mb-2">
              Hi, I'm <span className="text-cyan-400">Ayushi Kumari</span> —
              Software Engineer | Full Stack Developer | React.Js Enthusiast.
            </p>

            <p className="subtext">
              I'm Ayushi Kumari, a B.Tech Computer Science Engineering student at
              Vivekanand Global University with a strong passion for Frontend and
              Full Stack Web Development.

              I specialize in building responsive web applications using React.js,
              JavaScript, TypeScript, Tailwind CSS and modern frontend technologies.

              I enjoy creating clean, user-friendly interfaces, solving real-world
              problems and continuously improving my development skills through
              practical projects.
            </p>
          </div>

          <div className="absolute inset-x-0 pointer-events-none -bottom-4 h-1/2 sm:h-1/3 bg-gradient-to-t from-indigo" />
        </div>

        {/* Grid 2 */}

        <div className="grid-default-color grid-2">

          <div
            ref={grid2Container}
            className="flex items-center justify-center w-full h-full"
          >

            <p className="flex items-end text-5xl text-gray-500">
              DESIGN • DEVELOP • DEPLOY
            </p>

            <Card
              style={{ rotate: "75deg", top: "30%", left: "20%" }}
              text="React Js"
              containerRef={grid2Container}
            />

            <Card
              style={{ rotate: "-30deg", top: "60%", left: "45%" }}
              text="Typescript"
              containerRef={grid2Container}
            />

            <Card
              style={{ rotate: "90deg", bottom: "30%", left: "70%" }}
              text="Tailwind CSS"
              containerRef={grid2Container}
            />

            <Card
              style={{ rotate: "-45deg", top: "55%", left: "0%" }}
              text="JavaScript"
              containerRef={grid2Container}
            />

            <Card
              style={{ rotate: "20deg", top: "10%", left: "38%" }}
              text="HTML5"
              containerRef={grid2Container}
            />

            <Card
              style={{ rotate: "15deg", bottom: "10%", left: "5%" }}
              text="CSS3"
              containerRef={grid2Container}
            />

            <Card
              style={{ rotate: "-60deg", top: "15%", right: "5%" }}
              text=" Github"
              containerRef={grid2Container}
            />

            <Card
              style={{ rotate: "10deg", bottom: "50%", left: "75%" }}
              text="Git"
              containerRef={grid2Container}
            />

            <Card
              style={{ rotate: "30deg", top: "70%", left: "70%" }}
              image="assets/logos/react.svg"
              containerRef={grid2Container}
            />

            <Card
              style={{ rotate: "-45deg", top: "70%", left: "25%" }}
              image="assets/logos/github.svg"
              containerRef={grid2Container}
            />

            <Card
              style={{ rotate: "-45deg", top: "5%", left: "10%" }}
              image="assets/logos/javascript.svg"
              containerRef={grid2Container}
            />

            <Card
              style={{ rotate: "25deg", top: "5%", right: "20%" }}
              image="assets/logos/three.svg"
              containerRef={grid2Container}
            />

            <Card
              style={{ rotate: "-15deg", bottom: "10%", right: "5%" }}
              image="assets/logos/tailwindcss.svg"
              containerRef={grid2Container}
            />

            <Card
              style={{ rotate: "10deg", top: "45%", left: "50%" }}
              image="assets/logos/react.svg"
              containerRef={grid2Container}
            />
          </div>
        </div>

        {/* Grid 3 */}

        <div className="grid-black-color grid-3 relative overflow-hidden">

          <img
            src="assets/earth.jpg"
            alt="earth background"
            className="absolute inset-0 w-full h-full object-cover object-right opacity-80 -scale-x-100"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/30 to-transparent pointer-events-none" />

          <div className="relative z-10 w-[70%] md:w-[60%] pointer-events-none">

            <p className="headtext text-white drop-shadow-md">
              Location
            </p>

            <p className="subtext text-gray-300 drop-shadow-md">
              Bihar, India 🇮🇳
              <br />
              Open to Internship, Freelance and Remote Opportunities.
            </p>

          </div>
        </div>

        {/* Grid 4 */}

        <div className="grid-special-color grid-4">

          <div className="flex flex-col items-center justify-center gap-4 size-full">

            <p className="text-center headtext">
              Let's Create Amazing Digital Experiences 💖
            </p>

            <CopyEmailButton />

          </div>

        </div>

        {/* Grid 5 */}

        <div className="grid-default-color grid-5">

          <div className="z-10 w-[60%] pointer-events-none">

            <p className="headtext">Tech Stack</p>

            <p className="subtext">
             C • C++ • Java • HTML • CSS • Tailwind CSS • JavaScript •
             React.js • TypeScript • Git • GitHub
           </p>

          </div>

          <div className="absolute inset-y-0 w-full h-full left-[25%] md:left-[50%] opacity-100 pointer-events-none">
            <Frameworks />
          </div>

        </div>

      </div>
    </section>
  );
};

export default About;