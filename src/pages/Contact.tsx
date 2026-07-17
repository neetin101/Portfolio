import { Link } from 'react-router';
import GithubIcon from '../icons/GithubIcon';
import LinkedinIcon from '../icons/LinkedinIcon';
import MailIcon from '../icons/MailIcon';
import { experience } from './Home';

export default function Contact() {
  return (
    <section className="flex max-w-4xl flex-1 items-center justify-center self-center">
      <div className="p-8 text-center">
        <h1 className="font-serif text-4xl leading-tight font-bold text-white md:text-6xl">
          Let&apos;s Build Something Great Together
        </h1>

        <p className="mt-6 text-lg leading-relaxed text-slate-300 md:text-xl">
          Whether you&apos;re hiring for a full-time role, looking for a freelance developer, or want to discuss a
          software project, I&apos;d love to hear from you.
        </p>

        <p className="mt-5 text-lg leading-relaxed text-slate-300 md:text-xl">
          With {experience()} years of experience in software engineering, I enjoy building scalable, reliable, and
          user-focused applications. I&apos;m always interested in solving challenging technical problems and
          collaborating with talented teams.
        </p>

        <p className="mt-5 text-left text-lg leading-relaxed text-slate-300 md:text-xl">
          Feel free to reach out if you'd like to:
          <ul className="list-disc pl-6">
            <li>Discuss a software engineering opportunity</li>
            <li>Collaborate on a project</li>
            <li>Talk about web development, system design, or backend engineering</li>
            <li>Connect and exchange ideas</li>
          </ul>
        </p>

        <p className="mt-5 text-lg leading-relaxed text-slate-300 md:text-xl">
          I&apos;ll do my best to respond within 1-2 business days.
        </p>

        <div className="mt-5 flex items-center justify-center gap-4 [&_svg]:size-16">
          <Link
            to="https://www.linkedin.com/in/neetin-kumar-107525216"
            target="_blank"
            className="rounded-md bg-slate-400 p-3 hover:bg-slate-300"
          >
            <LinkedinIcon />
          </Link>
          <Link
            to="mailto:kumarneetin323@gmail.com"
            target="_blank"
            className="rounded-md bg-slate-400 p-3 hover:bg-slate-300"
          >
            <MailIcon />
          </Link>
          <Link
            to="https://github.com/neetin101"
            target="_blank"
            className="rounded-md bg-slate-400 p-3 hover:bg-slate-300"
          >
            <GithubIcon />
          </Link>
        </div>
      </div>
    </section>
  );
}
