const Contact = ({ country, state, city, pin }) => {
  return (
    <div>
      <h3>Contact</h3>
      <dl>
        <dt>Country</dt>
        <dd>{country}</dd>
        <dt>State</dt>
        <dd>{state}</dd>
        <dt>City</dt>
        <dd>{city}</dd>
        <dt>PIN code</dt>
        <dd>{pin}</dd>
      </dl>
    </div>
  )
}

export default Contact
