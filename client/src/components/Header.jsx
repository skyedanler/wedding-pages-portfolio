import Countdown from "./Countdown";

export default function Header() {
  return (
    <header>
      <h1>Skye & Zach</h1>

      <div className="date">
        <h2>
          <time datetime="2027-08-21T15:00">08.21.2027</time>
        </h2>
        <p> | </p>
        <Countdown />
      </div>
    </header>
  );
}
