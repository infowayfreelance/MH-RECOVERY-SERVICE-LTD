'use client'

import { useEffect } from 'react'

// Only the icons the site uses are requested (about 1.1 MB less than the full font).
// When adding a new icon, add its name here, in alphabetical order.
const ICON_NAMES = [
  'arrow_forward',
  'bolt',
  'build',
  'call',
  'car_crash',
  'chat',
  'check_circle',
  'checklist',
  'chevron_right',
  'directions_car',
  'emergency',
  'expand_more',
  'garage',
  'grid_view',
  'handshake',
  'hearing',
  'history_toggle_off',
  'key',
  'local_shipping',
  'location_on',
  'mms',
  'my_location',
  'no_crash',
  'phone_in_talk',
  'request_quote',
  'route',
  'rv_hookup',
  'schedule',
  'support',
  'tire_repair',
  'two_wheeler',
  'verified',
  'verified_user',
  'warning',
]

const ICON_FONT_HREF =
  'https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0..1,0' +
  `&icon_names=${ICON_NAMES.join(',')}&display=block`

export default function FontLoader() {
  useEffect(() => {
    if (document.querySelector(`link[href="${ICON_FONT_HREF}"]`)) return
    const link = document.createElement('link')
    link.rel = 'stylesheet'
    link.href = ICON_FONT_HREF
    document.head.appendChild(link)
  }, [])

  return null
}
