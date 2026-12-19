type Props = {
  variant: number
}

export function StoryChapterIcon({ variant }: Props) {
  const index = variant % 4
  const className = 'story-chapter__icon'
  if (index === 0) {
    return (
      <svg className={className} width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M6 4.5A1.5 1.5 0 0 1 7.5 3h9A1.5 1.5 0 0 1 18 4.5v15a.75.75 0 0 1-1.14.64L12 16.9l-4.86 3.24A.75.75 0 0 1 6 19.5v-15Z"
        />
      </svg>
    )
  }
  if (index === 1) {
    return (
      <svg className={className} width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M9.75 3a.75.75 0 0 0-.75.75v1.5H6.75A2.25 2.25 0 0 0 4.5 7.5v10.5A2.25 2.25 0 0 0 6.75 20.25h10.5A2.25 2.25 0 0 0 19.5 18V7.5A2.25 2.25 0 0 0 17.25 5.25H15V3.75a.75.75 0 0 0-.75-.75h-4.5Z"
        />
      </svg>
    )
  }
  if (index === 2) {
    return (
      <svg className={className} width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M12 2a7 7 0 0 0-4 12.74V18a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2v-3.26A7 7 0 0 0 12 2Zm0 3a4 4 0 0 1 0 8 4 4 0 0 1 0-8Z"
        />
      </svg>
    )
  }
  return (
    <svg className={className} width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M15 8.25a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.5 19.5a7.5 7.5 0 0 1 15 0v.75H4.5v-.75Z"
      />
    </svg>
  )
}