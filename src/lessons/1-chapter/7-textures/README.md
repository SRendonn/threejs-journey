# Textures

## Color/Albedo Texture

- Simplest one
- Applied on geometry

## Alpha Texture

- Grayscale image
- White part = visible
- Black part = invisible

## Height/Displacement

- Grayscale image
- Moves the vertices to create some relief
- Needs enough subdivision (widht/height segments)

## Normal

- Adds details
- Doesn't need subdivision (segments)
- Vertices won't move
- Lures the light around the face orientation (?)
- Better performance than adding a height texture

## Ambient Occlusion

- Grayscale image
- Adds fake shadows in crevices.
- Not phisically accurate
- Helps create contrast and see details

## Metalness / Metalic

- Grayscale image
- White is metalic
- Black is non-metalic
- Mostly for reflection

## Roughness

- Grayscale image
- In duo with metalness
- White is rough
- Black is smooth
- Mostly for light dissipation

## Usage of RGB channels

You could use RGB channels as ways to represent multiple textures in a single file. It's a matter of fine tuning and finding the right textures and resolutions.

For example: blue could mean height, while red could mean alpha.

# PBR

Physically-Based Rendering.

- Many techniques that tend to follow real life directions to get realistic results.
- Becoming the standard for realistic renders.

Textures like roughness and metalness follow these techniques more than others.

# Notes

## UV mapping/unwrapping

Unwrapping 3D model's surface into a 2D plane (UV map) to apply textures properly.

## Mipmapping: technique that creates pre-filtered, lower resolution versions of textures to improve performance based on render distance.

Three.js will usually perform mipmapping automatically (image needs to be power of 2), but it can be done manually as well.

### Minification (and magnification) filter

Happens when the pixels of the texture are smaller (or bigger for magnification) than the pixel of the render. In other words, the texture is too big for the surface it covers.

In Three.js, we can select the algorithm for the filter.

- THREE.LinearMipmapLinearFilter (default)
- THREE.NearestFilter
- THREE.LinearFilter
- THREE.NearestMipmapNearestFilter
- THREE.NearestMipmapLinearFilter
- THREE.LinearMipmapNearestFilter

NearestFilter is the cheapest to perform. Also, if using NearestFilter as a minification filter, mipmapping is not strictly required.
