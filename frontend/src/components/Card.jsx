import { Link } from 'react-router-dom'

export default function Card({ title, description, image, imageAlt = '', icon, action, value }) {
  return (
    <article className="panel flex h-full min-w-0 flex-col p-5 sm:p-6">
      {image && <img src={image} alt={imageAlt} className="mb-4 rounded-md" />}
      {icon && <span className="mb-4 flex size-12 items-center justify-center rounded-lg bg-soft text-xl font-bold text-navy" aria-hidden="true">{icon}</span>}
      <h3 className={value ? 'text-sm font-medium text-muted' : 'text-lg font-semibold tracking-tight'}>{title}</h3>
      {value && <p className="mt-1 text-3xl font-bold text-navy">{value}</p>}
      <p className="mt-2 text-sm leading-6 text-muted">{description}</p>
      {action && <Link to={action.to} className="mt-5 inline-flex w-fit items-center gap-2 text-sm font-semibold text-navy hover:underline">{action.label}<span aria-hidden="true">→</span></Link>}
    </article>
  )
}
