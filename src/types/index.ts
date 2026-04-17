export interface Program {
  num: string
  title: string
  text: string
  link: string
}

export interface TimelineItem {
  year: string
  title: string
  text: string
}

export interface Review {
  author: string
  source: string
  text: string
}

export interface Location {
  name: string
  detail: string
  tag: string
  isHQ: boolean
}
