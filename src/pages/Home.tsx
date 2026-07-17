export const experience = () => {
  const startDate = new Date('3 jan, 2022');
  const endDate = new Date();

  let yrs = endDate.getFullYear() - startDate.getFullYear();
  let months = endDate.getMonth() + 1;

  if (months === 12) {
    yrs++;
    months = 0;
  }

  let expText = `${yrs}Y`;
  if (months) {
    expText += ` ${months}M`;
  }

  return expText;
};

export default function Home() {
  return (
    <section className="flex max-w-4xl flex-1 items-center justify-center self-center">
      <div className="p-8 text-center">
        <p className="mb-4 text-sm tracking-[0.3em] text-green-200 uppercase">Software Developer</p>

        <h1 className="font-serif text-4xl leading-tight font-bold text-white md:text-6xl">
          Hi, I'm <span className="text-blue-400">Neetin...</span>
        </h1>

        <p className="mt-6 text-lg leading-relaxed text-slate-300 md:text-xl">
          I am a Computer Science and Engineering graduate from&nbsp;
          <span className="font-medium text-fuchsia-400">Malaviya National Institute of Technology, Jaipur</span>&nbsp;
          (2018-2022) with {experience()} of professional experience in software development, specializing in building
          modern, scalable, and user-friendly frontend applications.
        </p>

        <p className="mt-5 text-lg leading-relaxed text-slate-300 md:text-xl">
          My core expertise lies in frontend development using{' '}
          <span className="font-semibold text-pink-400">ReactJS</span>, where I enjoy crafting intuitive user
          experiences, building reusable components, and developing efficient solutions that bring ideas to life. I
          enjoy solving complex problems, designing clean architectures, and building products that deliver great user
          experiences.
        </p>

        <p className="mt-5 text-lg leading-relaxed text-slate-300 md:text-xl">
          Beyond frontend development, I explore backend technologies and build personal projects to deepen my
          understanding of full-stack engineering. I&apos;m always curious, constantly learning, and passionate about
          turning ideas into reliable software.
        </p>
      </div>
    </section>
  );
}
