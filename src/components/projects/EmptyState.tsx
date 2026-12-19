type Props = {
  title: string
  body: string
}

export function EmptyState({ title, body }: Props) {
  return (
    <div className="empty card card--elevated">
      <h2>{title}</h2>
      <p>{body}</p>
    </div>
  )
}
