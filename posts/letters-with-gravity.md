2026-12-21 | Creative coding

# How far should a letter fall?

On this homepage, the black hole pulls on the four section titles. Try following the arrow next to Projects while the letters move. The arrow drifts a little, but the area you can click stays put.

## Two kinds of movement

The renderer sends the black hole’s position to the page. Each button measures the direction from its center to the hole. Its contents move a few pixels in that direction, with a stronger pull nearby.

The letters get a second motion. Each one has a slightly different phase, so the wave travels along the word. In the vertical direction, the calculation looks like this:

```js
const wave = time * 0.9 + letterIndex * 0.3 + sectionIndex * 1.4
const dy = Math.sin(wave) * 0.8 * strength
```

The strength tops out at 1.8. Even at that limit, the extra vertical motion is only 1.44 pixels. The eye picks up the wave across the whole word while each letter stays close to its baseline.

## A steady target

Moving the button itself would also move the rectangle used to calculate its next position. Instead, the page measures the button and moves the contents inside it. Hovering or focusing the button removes the pull on that inner group. With reduced motion enabled, the letters stay still too.

The quickest way to see the difference is to switch on **Move**, drag the black hole toward a title, and then put the pointer over the title.

[See the motion code ↗](https://github.com/pym96/pym96.github.io/blob/main/src/App.tsx)
