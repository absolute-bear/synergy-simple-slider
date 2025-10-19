import '@/style.css'
import Slider from '@/slider'

document.addEventListener('DOMContentLoaded', () => {
  const vh = window.innerHeight * 0.01
  document.documentElement.style.setProperty('--vh', `${vh}px`)

  window.addEventListener('resize', () => {
    const vh = window.innerHeight * 0.01
    document.documentElement.style.setProperty('--vh', `${vh}px`)
  })

  const sliderEl = document.querySelector('.slider')
  if (sliderEl) new Slider(sliderEl)
})
