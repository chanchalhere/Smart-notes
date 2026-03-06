import clsx, { ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

const dateFormatter = new Intl.DateTimeFormat(window.context.locale, {
  dateStyle: 'short',
  timeStyle: 'short',
  timeZone: 'UTC'
})

export const formatDateFromMs = (ms: number) => dateFormatter.format(ms)

export const cn = (...args: ClassValue[]) => {
  return twMerge(clsx(...args))
}


/*import clsx, { ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'
export const formatDateFromMs = (ms: number) => {
  const locale = window.context?.locale ?? 'en-US'

  const formatter = new Intl.DateTimeFormat(locale, {
    dateStyle: 'short',
    timeStyle: 'short',
    timeZone: 'UTC'
  })

  return formatter.format(ms)
}







/*const dateFormatter = new Intl.DateTimeFormat(window.context.locale, {
  dateStyle: 'short',
  timeStyle: 'short',
  timeZone: 'UTC'
})

export const formatDateFromMs = (ms: number) => dateFormatter.format(ms)

export const cn = (...args: ClassValue[]) => {
  return twMerge(clsx(...args))
}









/*import clsx, {ClassValue} from 'clsx'
import {twMerge} from 'tailwind-merge'
export const cn=(...args:ClassValue[])=>{
    return twMerge(clsx(...args))
}*/