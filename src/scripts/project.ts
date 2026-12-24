// Project pages: fixed bar, interactive example and the video's play button.
const page = document.querySelector<HTMLElement>('.pg')!
const content = page.querySelector<HTMLElement>('.an')!

const stick = () => page.classList.toggle('stuck', content.getBoundingClientRect().top <= 53)
addEventListener('scroll', stick, { passive: true })
addEventListener('resize', stick)
stick()

// data-c: option. data-r: row that belongs to one option. data-v: block shown for one option. data-n: one text per option.
const options = [...page.querySelectorAll<HTMLElement>('[data-c]')]
const result = page.querySelector<HTMLElement>('[data-n]')
const results: string[] = result ? JSON.parse(result.dataset.n!) : []
for (const option of options) {
  option.addEventListener('click', () => {
    const chosen = option.dataset.c!
    options.forEach(o => o.setAttribute('aria-pressed', String(o === option)))
    page.querySelectorAll<HTMLElement>('[data-r]').forEach(row => row.classList.toggle('no', row.dataset.r !== chosen))
    page.querySelectorAll<HTMLElement>('[data-v]').forEach(block => block.classList.toggle('on', block.dataset.v === chosen))
    if (result) result.textContent = results[Number(chosen)]
  })
}

const play = page.querySelector<HTMLButtonElement>('.ply')
const video = page.querySelector('video')
if (play && video) {
  video.controls = false
  play.hidden = false
  play.addEventListener('click', () => {
    video.controls = true
    play.remove()
    video.focus({ preventScroll: true })
    video.play()
  })
}

export {}
