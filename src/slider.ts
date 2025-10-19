export default class Slider {
  private readonly container: Element
  private current: number
  private readonly slides: Element[]
  private readonly total: number
  private readonly track: HTMLElement

  constructor(container: Element) {
    this.container = container
    this.track = this.container.querySelector('.slider__track')!
    this.slides = Array.from(this.track.children)!

    this.current = 0
    this.total = this.slides.length

    this.init()
    this.update()
  }

  private init() {
    const prevButton = this.container.querySelector('.slider-nav__button.-prev button')!
    const nextButton = this.container.querySelector('.slider-nav__button.-next button')!

    prevButton.addEventListener('click', (evt) => {
      evt.preventDefault()

      if (this.current > 0) {
        this.current--
      } else {
        this.current = this.total - 1
      }

      this.update()
    })

    nextButton.addEventListener('click', (evt) => {
      evt.preventDefault()

      if (this.current < this.total - 1) {
        this.current++
      } else {
        this.current = 0
      }

      this.update()
    })
  }

  private update() {
    const sliderInfo = this.container.querySelector('.slider-info')
    if (sliderInfo) {
      sliderInfo.textContent = `Изображение ${this.current + 1} из ${this.total}`
    }

    this.track.style.transform = `translateX(-${this.current * 100}%)`
  }
}
