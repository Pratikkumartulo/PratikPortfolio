export default function SectionHeading({ id, title, note }) {
  return (
    <div className="sh" data-reveal>
      <h2 id={id}>{title}</h2>
      {note && <p className="muted">{note}</p>}
    </div>
  )
}
