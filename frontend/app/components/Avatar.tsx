type AvatarProps = {
  person: {
    firstName?: string
    lastName?: string
    image?: {
      asset: {
        _ref: string
      }
    }
  }
  small?: boolean
}

export default function Avatar({person, small = false}: AvatarProps) {
  const {firstName, lastName} = person
  const name = `${firstName} ${lastName}`

  return (
    <div className="flex items-center gap-2">
      <div
        className={`${
          small ? 'w-8 h-8' : 'w-12 h-12'
        } rounded-full bg-gray-200 flex items-center justify-center text-gray-600 font-medium ${
          small ? 'text-xs' : 'text-sm'
        }`}
      >
        {firstName?.charAt(0)}
        {lastName?.charAt(0)}
      </div>
      {!small && <span className="text-sm text-gray-700">{name}</span>}
    </div>
  )
}
