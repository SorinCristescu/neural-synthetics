import {PageBuilderSection} from '@/sanity/lib/types'

type CtaProps = {
  block: PageBuilderSection
  index: number
  pageId: string
  pageType: string
}

export default function Cta({block}: CtaProps) {
  // Placeholder component for the old Sanity schema callToAction block
  // This will be replaced with proper implementation later
  return (
    <div className="w-full bg-gray-100 text-center text-gray-500 p-20 rounded">
      Call to Action Block - To be implemented
    </div>
  )
}
