import redirectIcon from "./assets/icons/redirect.svg";

export default function App() {
  return (
    <div className="h-screen flex flex-col items-center justify-center text-center mx-auto bg-slate-300">
      <div>
        <h1 className="font-extrabold text-9xl py-10">Hi, I am Neetin.</h1>
        <a
          href="https://www.linkedin.com/in/neetin-kumar-107525216/"
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-4xl flex items-center gap-4 w-fit mx-auto text-blue-500 underline"
        >
          LinkedIn
          <img src={redirectIcon} className="size-10 inline" />
        </a>
      </div>
    </div>
  );
}
