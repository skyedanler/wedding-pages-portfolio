function Details() {

  return (
    <>
      <address>
      <h3>The Estate at Seven Elms</h3>
      <p>
        401 Shapleigh Rd<br />
        Lebanon, ME 04027<br />
        United States
      </p>
        </address>

      <section className="timeline">
        <div>
          <h4>
            <time datetime="2027-08-21T15:00">3:00 PM</time>
          </h4>
          <p>Ceremony</p>
        </div>
        <div>
          <h4>
          <time datetime="2027-08-21T16:00">4:00 PM</time>
          </h4>
          <p>Cocktail Hour: grab a drink, a friend, and a board game!</p>
        </div>
        <div className="reception">
          <h4>
          <time datetime="2027-08-21T17:00">5:00 PM</time>
          </h4>
          <p>Reception: time to grab some nourishment, a little sweet treat, and get on the dance floor!</p>
        </div>
      </section>
    </>
  );
}

export default Details;