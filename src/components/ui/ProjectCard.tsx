type Props = {
  image: string
  title: string
  description: string
}

export default function ProjectCard({ image, title, description }: Props) {
  return (
    <div className="group overflow-hidden rounded-xl bg-white shadow-md transition-shadow hover:shadow-xl">
      <div className="relative h-64 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
      </div>
      <div className="p-5">
        <h3 className="text-lg font-semibold text-ak-charcoal">{title}</h3>
        <p className="mt-1 text-sm text-ak-text-light">{description}</p>
      </div>
    </div>
  )
}
