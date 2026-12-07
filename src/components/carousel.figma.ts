// url=https://www.figma.com/design/SzdQdSKeKNtHyPHbioFkV8/Lyra?node-id=2813-1240
// source=src/components/carousel.tsx
// component=Carousel
import figma from "figma"

const instance = figma.selectedInstance


export default {
  id: "carousel",
  imports: ['import { Carousel, CarouselItem } from "lyra-kit"'],
  example: figma.code`<Carousel aria-label="Slides" previousLabel="Previous slide" nextLabel="Next slide">\n  <CarouselItem>1</CarouselItem>\n  <CarouselItem>2</CarouselItem>\n</Carousel>`,
  metadata: { nestable: true },
}
