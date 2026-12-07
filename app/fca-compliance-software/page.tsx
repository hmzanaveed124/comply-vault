import { permanentRedirect } from 'next/navigation'

// Keep existing links working without publishing a second UK solution page.
export default function FCAComplianceSoftwarePage(): never {
  permanentRedirect('/uk/fca-compliance-software')
}
