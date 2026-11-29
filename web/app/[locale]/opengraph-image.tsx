import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'

export const alt = 'Lumavok — Local solutions. Global standards.'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function OpenGraphImage() {
  const logo = await readFile(join(process.cwd(), 'public/lumavok-logo-dark.png'))

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#001326',
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse renders native image elements. */}
        <img
          src={`data:image/png;base64,${logo.toString('base64')}`}
          alt={alt}
          width={1040}
          height={379}
        />
      </div>
    ),
    size,
  )
}
