import fs from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const root = 'C:/Users/victo/OneDrive/PROYECTOS/WEB-BODA/web-boda-VP'
const assetsRoot =
  'C:/Users/victo/.cursor/projects/c-Users-victo-OneDrive-PROYECTOS-WEB-BODA-web-boda-VP/assets'
const outDir = path.join(root, 'public', 'crops')

const jobs = [
  {
    src: 'c__Users_victo_AppData_Roaming_Cursor_User_workspaceStorage_01da96efdad77659e3882ad315171f34_images_pagina1_total-d1f72273-e5ab-4c51-83c4-462f894c88e2.png',
    out: 'hero-candles.png',
    extract: { left: 332, top: 28, width: 145, height: 220 },
  },
  {
    src: 'c__Users_victo_AppData_Roaming_Cursor_User_workspaceStorage_01da96efdad77659e3882ad315171f34_images_pagina1_total-d1f72273-e5ab-4c51-83c4-462f894c88e2.png',
    out: 'hero-coupe.png',
    extract: { left: 18, top: 690, width: 128, height: 270 },
  },
  {
    src: 'c__Users_victo_AppData_Roaming_Cursor_User_workspaceStorage_01da96efdad77659e3882ad315171f34_images_pagina3_total-ffd284d7-16e3-40d2-ac97-3ce1f02e13a3.png',
    out: 'timeline-rings.png',
    extract: { left: 48, top: 24, width: 225, height: 190 },
  },
  {
    src: 'c__Users_victo_AppData_Roaming_Cursor_User_workspaceStorage_01da96efdad77659e3882ad315171f34_images_pagina3_total-ffd284d7-16e3-40d2-ac97-3ce1f02e13a3.png',
    out: 'timeline-cocktail.png',
    extract: { left: 220, top: 210, width: 200, height: 220 },
  },
  {
    src: 'c__Users_victo_AppData_Roaming_Cursor_User_workspaceStorage_01da96efdad77659e3882ad315171f34_images_pagina3_total-ffd284d7-16e3-40d2-ac97-3ce1f02e13a3.png',
    out: 'timeline-plate.png',
    extract: { left: 30, top: 470, width: 235, height: 240 },
  },
  {
    src: 'c__Users_victo_AppData_Roaming_Cursor_User_workspaceStorage_01da96efdad77659e3882ad315171f34_images_pagina3_total-ffd284d7-16e3-40d2-ac97-3ce1f02e13a3.png',
    out: 'timeline-disco.png',
    extract: { left: 215, top: 720, width: 225, height: 250 },
  },
  {
    src: 'c__Users_victo_AppData_Roaming_Cursor_User_workspaceStorage_01da96efdad77659e3882ad315171f34_images_pagina3_total-ffd284d7-16e3-40d2-ac97-3ce1f02e13a3.png',
    out: 'timeline-swirl-top.png',
    extract: { left: 145, top: 170, width: 70, height: 95 },
  },
  {
    src: 'c__Users_victo_AppData_Roaming_Cursor_User_workspaceStorage_01da96efdad77659e3882ad315171f34_images_pagina3_total-ffd284d7-16e3-40d2-ac97-3ce1f02e13a3.png',
    out: 'timeline-swirl-mid.png',
    extract: { left: 265, top: 468, width: 80, height: 95 },
  },
  {
    src: 'c__Users_victo_AppData_Roaming_Cursor_User_workspaceStorage_01da96efdad77659e3882ad315171f34_images_pagina3_total-ffd284d7-16e3-40d2-ac97-3ce1f02e13a3.png',
    out: 'timeline-swirl-bottom.png',
    extract: { left: 150, top: 705, width: 80, height: 95 },
  },
  {
    src: 'c__Users_victo_AppData_Roaming_Cursor_User_workspaceStorage_01da96efdad77659e3882ad315171f34_images_pagina4_total-d7f209f5-bcd7-466f-81a7-061420668f03.png',
    out: 'rsvp-pear.png',
    extract: { left: 0, top: 0, width: 155, height: 180 },
  },
  {
    src: 'c__Users_victo_AppData_Roaming_Cursor_User_workspaceStorage_01da96efdad77659e3882ad315171f34_images_pagina4_total-d7f209f5-bcd7-466f-81a7-061420668f03.png',
    out: 'rsvp-dove.png',
    extract: { left: 325, top: 760, width: 160, height: 220 },
  },
  {
    src: 'c__Users_victo_AppData_Roaming_Cursor_User_workspaceStorage_01da96efdad77659e3882ad315171f34_images_pagina5_total-167d2501-60b4-4e61-a0d0-8de9e2023145.png',
    out: 'faq-hand.png',
    extract: { left: 330, top: 0, width: 95, height: 105 },
  },
  {
    src: 'c__Users_victo_AppData_Roaming_Cursor_User_workspaceStorage_01da96efdad77659e3882ad315171f34_images_pagina5_total-167d2501-60b4-4e61-a0d0-8de9e2023145.png',
    out: 'faq-flowers.png',
    extract: { left: 140, top: 725, width: 250, height: 260 },
  },
  {
    src: 'c__Users_victo_AppData_Roaming_Cursor_User_workspaceStorage_01da96efdad77659e3882ad315171f34_images_pagina6_total-d4c133dd-52ce-41ab-8bab-2470d38c1cb0.png',
    out: 'gift-ribbon.png',
    extract: { left: 30, top: 760, width: 430, height: 105 },
  },
  {
    src: 'c__Users_victo_AppData_Roaming_Cursor_User_workspaceStorage_01da96efdad77659e3882ad315171f34_images_pagina2_total-fd913507-5909-4afb-8a68-953ca98d0045.png',
    out: 'locations-top.png',
    extract: { left: 28, top: 18, width: 440, height: 170 },
  },
  {
    src: 'c__Users_victo_AppData_Roaming_Cursor_User_workspaceStorage_01da96efdad77659e3882ad315171f34_images_pagina2_total-fd913507-5909-4afb-8a68-953ca98d0045.png',
    out: 'locations-bottom.png',
    extract: { left: 28, top: 840, width: 440, height: 145 },
  },
]

await fs.mkdir(outDir, { recursive: true })

await Promise.all(
  jobs.map(async ({ src, out, extract }) => {
    const input = path.join(assetsRoot, src)
    const output = path.join(outDir, out)

    await sharp(input)
      .extract(extract)
      .trim()
      .png()
      .toFile(output)
  }),
)

console.log(`Created ${jobs.length} crops in ${outDir}`)
