export default function Countdown() {
  const currentDay = new Date().getTime();
  const weddingDate = new Date("Aug 21, 2027 00:00:00").getTime();

  const countdown = weddingDate - currentDay;

  if (countdown <= 0) {
    return <h2>It's here! See you soon!</h2>;
  }

  const days = Math.ceil(countdown / (1000 * 60 * 60 * 24));

  return <h2>{days} days to go!</h2>;
}
