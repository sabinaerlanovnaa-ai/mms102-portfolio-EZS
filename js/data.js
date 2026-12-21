/* ==========================================================================
   data.js — ВСЕ данные портфолио в одном месте.

   Как это работает: этот файл создаёт глобальный объект window.PORTFOLIO.
   Остальные скрипты (gallery.js, video.js, audio.js, viewer.js) читают его
   и сами строят карточки, списки и описания. Поэтому, чтобы добавить работу,
   тебе НЕ нужно трогать HTML — достаточно скопировать блок { ... } ниже,
   положить файл в assets/ и поправить пути и тексты.

   Пока файлов в assets/ нет, сайт показывает цветные заглушки — ничего не ломается.

   Для каждой работы по заданию нужны: Title, Concept, Tools and techniques,
   Work performed, Author and contributions. Они уже есть в каждом блоке.
   Все тексты в [квадратных скобках] — плейсхолдеры, замени их своими.
   ========================================================================== */

window.PORTFOLIO = {

  /* ---------- IMAGE EDITING ------------------------------------------- */
  images: [
    // {
    //   title: "[Image title 01]",
    //   category: "Retouching",                       // по category строятся кнопки-фильтры
    //   src: "assets/images/photo-01.jpg",            // полное изображение (открывается в lightbox)
    //   thumb: "assets/images/photo-01.jpg",          // можно указать уменьшенную копию для скорости
    //   alt: "[Describe what is visible in the image]", // альтернативный текст — обязателен
    //   concept: "[What the work communicates or demonstrates.]",
    //   tools: "[Photoshop — frequency separation, layer masks, curves.]",
    //   work: "[Specific actions: removed distracting objects, retouched skin, matched colour and contrast.]",
    //   author: "[Author full name]",
    //   role: "[Retouching]"
    // },

    {
  // title: "Charity Poster 01 ",
  // category: "Digital Design",
  // src: "assets/images/charity.png",
  // thumb: "assets/images/charity.png",
  // alt: "Charity poster promoting a clothing donation campaign",
  // concept: "A promotional poster encouraging people to donate clothes and support a charitable initiative.",
  // tools: "Photoshop: AI-generated imagery, typography, graphic elements and layout design",
  // work: "Created a charity poster using AI-generated imagery, designed text elements, graphic panels and logo placement. Developed the visual composition and layout to communicate the campaign's message.",
  // author: "Sabina Sultankazy",
  // role: "Graphic Design and Art Direction"

title: "Student Day",
  category: "Digital Art",
  src: "assets/images/student.png",
  thumb: "assets/images/student.png",
  alt: "Student Day promotional social media post featuring an AI-generated image, logo and typography.",
  concept: "A promotional visual created for Student Day, inspired by a visual reference and designed to celebrate student life through an engaging and modern composition.",
  tools: "AI image generation, Adobe Photoshop, logo integration, typography and color adjustments.",
  work: "Created a promotional social media post using an AI-generated image based on a visual reference. Incorporated the provided logo and custom typography, combining them into a cohesive composition that communicates the Student Day theme.",
  author: "EZS",
  role: "Digital Art & Graphic Design"
},

    {
  title: "Illustrated Graphic Composition",
  category: "Compositing",
  src: "assets/images/artt.png",
  thumb: "assets/images/artt.png",
  alt: "A digitally generated illustrated composition with colorful graphic elements, typography and icons.",
  concept: "Creating a visually engaging illustrated composition by combining an AI-generated image with colorful graphic elements and typography.",
  tools: "Adobe Photoshop, AI image generation, typography, color adjustments and graphic elements.",
  work: "Created a stylized illustrated image using AI generation, then enhanced the composition with carefully selected colors, text and decorative icons. Combined different visual elements to create a cohesive and expressive graphic design.",
  author: "EZS",
  role: "Digital Compositing"
},

    {
  title: "Flower Composition",
  category: "Retouching",
  src: "assets/images/assignment.png",
  thumb: "assets/images/assignment.png",
  alt: "A photo manipulation assignment featuring a flower seamlessly integrated into a different photograph.",
  concept: "The concept was to create a seamless photo composition by combining elements from different images while maintaining a natural and realistic appearance.",
  tools: "Adobe Photoshop, object selection, background removal, layer masking, color correction, lighting and shadow adjustments.",
  work: "Extracted a flower from a separate photograph and integrated it into a new image. Adjusted its position, scale, lighting, colors and shadows to blend it naturally into the original composition, making it appear as though the flower was part of the scene from the beginning.",
  author: "EZS",
  role: "Photo Retouching"
},


{
  title: "SITAM — Sticker Pack",
  category: "Graphic Design",
  src: "assets/images/we-stickers.png",
  thumb: "assets/images/we-stickers.png",
  alt: "SITAM sticker pack design",
  concept: "A creative sticker pack developed for SITAM, reflecting its identity through unique graphic elements and expressive visual design.",
  tools: "Adobe Illustrator, typography, vector graphics, custom illustrations, and graphic effects.",
  work: "Designed a collection of original SITAM stickers, combining distinctive typography, visual elements, and creative compositions to create a cohesive and recognizable sticker collection.",
  author: "EZS",
  role: "Graphic Designer"
},



    {
    title: "SDU Running Club Sticker",
    category: "Digital art",
    src: "assets/images/run.svg",
    thumb: "assets/images/run.svg",
    alt: "A typographic sticker designed for the SDU Running Club, featuring a composition made entirely of text and lines.",
    concept: "A sticker design created for the SDU Running Club. The concept combines typography and dynamic line compositions to convey movement, speed, and the energy of running.",
    tools: "Adobe Illustrator, vector illustration, typography, line-based composition.",
    work: "Designed a custom sticker using text as the main visual element, arranging letters and lines into a dynamic graphic composition that reflects the identity and spirit of the SDU Running Club.",
    author: "EZS",
    role: "Graphic Design / Illustration"
    },
    {
  

    title: "Charity Poster",
    category: "Digital Design",
    src: "assets/images/charity.png",
    thumb: "assets/images/charity.png",
    alt: "Charity poster promoting a clothing donation campaign",
    concept: "A promotional poster encouraging people to donate clothes and support a charitable initiative.",
    tools: "Photoshop: AI-generated imagery, typography, graphic elements and layout design",
    work: "Created a charity poster using AI-generated imagery, designed text elements, graphic panels and logo placement. Developed the visual composition and layout to communicate the campaign's message.",
    author: "EZS",
    role: "Graphic Design and Art Direction"

     
    },



    {
  title: "SDU Student Government Sticker Pack",
  category: "Graphic Design",
  src: "assets/images/sg-stickers.png",
  thumb: "assets/images/sg-stickers.png",
  alt: "SDU Student Government — We Are One sticker pack",
  concept: "A branded sticker pack created for SDU Student Government, reflecting the organization's identity, unity, student community, and spirit of leadership.",
  tools: "Adobe Illustrator, typography, vector graphics, custom shapes, color composition, and graphic effects.",
  work: "Created a collection of unique stickers featuring SDU Student Government logos, slogans, university symbols, and student-related graphics. Used a consistent blue and white color palette, bold typography, and creative compositions to build a recognizable visual identity.",
  author: "EZS",
  role: "Graphic Designer"
},



    {
  title: "Running Fest",
  category: "Digital Art",
  src: "assets/images/running.png",
  thumb: "assets/images/running.png",
  alt: "Running Fest promotional visual featuring a runner and bold typography.",
  concept: "A dynamic promotional visual created for a Running Fest, capturing the energy, movement and excitement of a running event.",
  tools: "AI image generation, Adobe Photoshop, typography, image editing and color correction.",
  work: "Created a promotional composition featuring an AI-generated image of a running athlete, combined with event-related typography and graphic elements. Focused on creating a dynamic visual that communicates movement, energy and the spirit of the festival.",
  author: "EZS",
  role: "Digital Art & Graphic Design"
},
    {
  title: "We Are One",
  category: "Graphic Design",
  src: "assets/images/we.png",
  thumb: "assets/images/we.png",
  alt: "We Are One — vector sticker poster",
  concept: "A visual concept about unity, connection, and individuality expressed through bold typography and vibrant graphic elements.",
  tools: "Adobe Illustrator, vector shapes, noise textures, shadows, color contrast, and custom graphic effects.",
  work: "Created a vector-based sticker design combining expressive typography, bold colors, contrasting shadows, and grainy textures. The composition uses visual contrast and layered effects to create a distinctive sticker-like aesthetic.",
  author: "EZS",
  role: "Graphic Designer"
},



{
  title: "SDU Run Club Sticker Pack",
  category: "Graphic Design",
  src: "assets/images/stickerpack.png",
  thumb: "assets/images/stickerpack.png",
  alt: "SDU Run Club sticker pack design",
  concept: "A creative sticker pack designed for SDU Run Club, capturing the energy of running, an active lifestyle, motivation, and community spirit.",
  tools: "Adobe Illustrator, typography, vector graphics, custom illustrations, shapes, and graphic effects.",
  work: "Created a collection of original stickers inspired by running culture, sports, and the Run Club community. Combined dynamic typography, sporty visual elements, and creative graphic compositions to develop a recognizable and engaging visual identity for the club.",
  author: "EZS",
  role: "Graphic Designer"
},



    {
  
      title: "New Minister Announcement",
      category: "Digital art",
      src: "assets/images/minister.png",
      thumb: "assets/images/minister.png",
      alt: "Official announcement poster for the newly appointed Minister of Internal Affairs of SDU Government",
      concept: "An announcement poster introducing the newly appointed Minister of Internal Affairs of SDU Government.",
      tools: "Adobe Photoshop, Adobe Illustrator, typography and digital graphic design techniques.",
      work: "Created a digital announcement poster to introduce the new Minister of Internal Affairs of SDU Government, focusing on visual identity, typography, and clear presentation of the appointment.",
      author: "EZS",
      role: "Poster Design"
    },
    {
  title: "Photo Puzzle Collage",
  category: "Digital art",
  src: "assets/images/collage.png",
  thumb: "assets/images/collage.png",
  alt: "A digital collage composed of multiple photographs arranged as a puzzle.",
  concept: "A creative composition combining multiple photographs into a cohesive puzzle-style collage.",
  tools: "Adobe Photoshop, photo compositing, masking, and image manipulation.",
  work: "Created a puzzle-style collage by combining and arranging multiple photographs in Adobe Photoshop.",
  author: "EZS",
  role: "Photo Manipulation"
}
  ],

  /* Canvas-слайдер «до / после» (page: image.html). Если файлов нет — рисуется демо-сцена. */
  compare: {
    before: "assets/images/edited.png",
    after: "assets/images/collage.png",
    altBefore: "[Original photo before editing]",
    altAfter: "[The same photo after editing]"
  },

  /* ---------- VIDEO EDITING ------------------------------------------- */
  videos: [
    
{
  id: "showreel",
  title: "Creative Slump",
  src: "assets/video/creative slump.mp4",
  poster: "assets/images/creativeslump-cover.png",
  duration: "1:51",
  tag: "Video Editing",
  techniques: ["Video Editing", "Cutting", "Sequencing", "Transitions", "Sound Synchronization", "2D Animation"],
  concept: "A creative animated video exploring the feeling of being stuck in a creative slump through illustrated scenes, visual storytelling, and dynamic editing.",
  tools: "Adobe Premiere Pro, video editing, 2D animation, timing, transitions, and sound synchronization.",
  work: "Edited and assembled illustrated scenes into a cohesive video narrative. Worked on clip sequencing, pacing, smooth transitions, and synchronization of visuals with audio. Combined hand-drawn illustrations and animated elements to create an engaging visual experience.",
  author: "EZS",
},


{
  id: "short-film",
  title: "Pop Star Ad",
  src: "assets/video/film-02.mp4",
  poster: "assets/images/aeeda-cover.png",
  duration: "0:20",
  tag: "Commercial Video",
  techniques: ["Video Editing", "Sequencing", "Transitions", "Colour Correction", "Sound Synchronization"],
  concept: "A short promotional video created to capture attention, highlight the pop star aesthetic, and communicate a vibrant and energetic visual identity.",
  tools: "Adobe Premiere Pro, video editing, colour correction, transitions, and audio synchronization.",
  work: "Edited a 20-second promotional video by selecting and arranging footage, creating dynamic cuts, adding smooth transitions, adjusting colours, and synchronizing visuals with music to achieve an engaging commercial-style result.",
  author: "EZS",
  role: "Video Editor"
},



    

{
  id: "short-film",
  title: "404 Music Video",
  src: "assets/video/clip.mp4",
  poster: "assets/images/clip-cover.png",
  duration: "0:25",
  tag: "Music Video",
  techniques: [
    "Video Editing",
    "Text Effects",
    "Animated Subtitles",
    "Transitions",
    "Footage Sequencing",
    "Sound Synchronization"
  ],
  concept: "A short music video created for the song by the band 404. The visual concept focuses on combining footage, animated text, and subtitles to complement the music and create a distinctive visual atmosphere.",
  tools: "Adobe Premiere Pro, video editing, text animation, subtitle design, transitions, and audio synchronization.",
  work: "Edited a short music video for the band 404 by selecting and arranging footage, creating dynamic cuts, adding animated text effects and subtitles, applying transitions, and synchronizing the visuals with the music. Focused on matching the editing rhythm to the song and creating an engaging visual experience.",
  author: "EZS",
  role: "Video Editor"
},


{
  id: "promo",
  title: "How to Avoid Procrastination?",
  src: "assets/video/procrastination.mp4",
  poster: "assets/images/procrastination-cover.png",
  duration: "1:42",
  tag: "Short Film",
  techniques: ["Video Editing", "Titles", "Colour Correction", "Transitions"],
  concept: "A short video project exploring the theme of procrastination and its impact on productivity, time management, and everyday life.",
  tools: "Adobe Premiere Pro, video editing, colour correction, title animation, and sound synchronization.",
  work: "Edited a short video by arranging footage, refining transitions, adding titles, adjusting colours, and synchronizing visual elements with the audio to create a cohesive final sequence.",
  author: "EZS",
  role: "Video Editor"
},

{
  id: "short-film",
  title: "Vocal Performance",
  src: "assets/video/mini-clip.mp4",
  poster: "assets/images/mini-clip-cover.png",
  duration: "0:24",
  tag: "Music Video",
  techniques: [
    "Video Editing",
    "Text Animation",
    "Animated Subtitles",
    "Visual Effects",
    "Dynamic Cuts",
    "Transitions",
    "Audio Synchronization"
  ],
  concept: "A short music video featuring one of the members of the band 404 performing her vocal part. The visual style combines expressive footage, creative typography, and animated subtitles to emphasize the performance and complement the song's atmosphere.",
  tools: "Adobe Premiere Pro, video editing, text animation, subtitle design, visual effects, transitions, and audio synchronization.",
  work: "Created a short performance-based music video featuring one of the band's members. Edited and arranged the footage to highlight her performance, added animated text and subtitles, incorporated visual effects and transitions, and synchronized every element with the music. Focused on creating a dynamic visual rhythm and a cohesive aesthetic that enhances the overall mood of the song.",
  author: "EZS",
  role: "Video Editor"
},




{
  id: "short-film",
  title: "Zerde — Visual Edit",
  src: "assets/video/Zerde-clip.mp4",
  poster: "assets/images/zerde-cover.png",
  duration: "0:16",
  tag: "Music Video Edit",
  techniques: [
    "Video Editing",
    "Photo Animation",
    "Text Animation",
    "Animated Subtitles",
    "Flash Effects",
    "Light Effects",
    "Dynamic Transitions",
    "Audio Synchronization"
  ],
  concept: "A short visual music edit featuring Zerde, combining photographs, typography, and dynamic visual effects. The concept focuses on creating an expressive and aesthetic presentation that complements the music and highlights the artist.",
  tools: "Adobe Premiere Pro, photo editing, text animation, subtitle design, flash effects, transitions, and audio synchronization.",
  work: "Created a short music edit featuring Zerde by combining photographs and visual elements into a dynamic sequence. Added animated subtitles, creative text effects, flashes, light effects, and transitions. Carefully synchronized the editing and visual effects with the music to create an engaging and cohesive aesthetic.",
  author: "EZS",
  role: "Video Editor"
},



{
  id: "short-film",
  title: "Music — Visual Edit",
  src: "assets/video/bile-clip.mp4",
  poster: "assets/images/bile-cover.png",
  duration: "0:17",
  format: "9:16",
  tag: "Music Video Edit",
  techniques: [
    "Video Editing",
    "Vertical Video Editing",
    "Photo Animation",
    "Animated Subtitles",
    "Typography Animation",
    "Flash Effects",
    "Light Effects",
    "Visual Effects",
    "Dynamic Transitions",
    "Audio Synchronization"
  ],
  concept: "A short vertical music edit designed in a 9:16 format for social media. The video combines photographs, animated subtitles, expressive typography, and dynamic visual effects to create an engaging visual presentation that complements the music.",
  tools: "Adobe Premiere Pro, photo editing, subtitle animation, typography, visual effects, transitions, and audio synchronization.",
  work: "Created a 16-second vertical music edit. Combined photographs with animated subtitles and creative typography. Added flash effects, light effects, visual overlays, and dynamic transitions to enhance the visual style. Synchronized text animations, transitions, and effects with the music to create a polished and engaging result.",
  author: "EZS",
  role: "Video Editor"
},



{
  id: "short-film",
  title: "History News Video",
  src: "assets/video/history.mp4",
  poster: "assets/images/history-cover.png",
  duration: "1:23",
  tag: "News Video",
  techniques: [
    "Video Editing",
    "Footage Sequencing",
    "Video Cuts",
    "Transitions",
    "Sound Synchronization",
    "Audio Editing"
  ],
  concept: "A historical news video created to present an important event in an informative and engaging way. The video combines historical footage, carefully selected frames, and synchronized audio to tell the story clearly.",
  tools: "Adobe Premiere Pro, video editing, footage sequencing, cuts, transitions, and audio synchronization.",
  work: "Created a historical news video by selecting and arranging relevant footage, combining different shots through editing cuts and transitions, and synchronizing audio with the video. Focused on creating a coherent sequence of frames, maintaining smooth transitions, and ensuring that sound and visuals work together to communicate the historical story effectively.",
  author: "EZS",
  role: "Video Editor"
},

{
  id: "short-film",
  title: "Rhythm & Visuals",
  src: "assets/video/fashion-killer.mp4",
  poster: "assets/images/fashion-killer.png",
  duration: "0:18",
  format: "16:9",
  tag: "Music Video Edit",
  techniques: [
    "Video Editing",
    "Embedded Subtitles",
    "Animated Typography",
    "Text Animation",
    "Photo Animation",
    "Visual Effects",
    "Dynamic Transitions",
    "Audio Synchronization"
  ],
  concept: "A music video edit in a standard horizontal format. The video combines embedded subtitles, animated typography, and dynamic visual elements to create an engaging visual presentation that complements the music.",
  tools: "Adobe Premiere Pro, video editing, subtitle integration, typography animation, visual effects, transitions, and audio synchronization.",
  work: "Created an 18-second music video. Integrated subtitles directly into the video. Added animated text, typography effects, and smooth transitions to create a visually engaging composition. Synchronized subtitles and visual elements with the music.",
  author: "EZS",
  role: "Video Editor"
},



{
  id: "short-film",
  title: "Maya — Music Video Part",
  src: "assets/video/maya-part.mp4",
  poster: "assets/images/maya-cover.png",
  duration: "0:18",
  format: "16:9",
  tag: "Music Video Edit",
  techniques: [
    "Video Editing",
    "Embedded Subtitles",
    "Animated Typography",
    "Text Animation",
    "Photo Animation",
    "Visual Effects",
    "Dynamic Transitions",
    "Audio Synchronization"
  ],
  concept: "A selected part of a music video featuring animated subtitles, expressive typography, and dynamic visual elements. The edit focuses on visual rhythm and synchronization between text, transitions, and music.",
  tools: "Adobe Premiere Pro, video editing, subtitle integration, typography animation, visual effects, transitions, and audio synchronization.",
  work: "Edited an 18-second fragment of a music video. Integrated subtitles directly into the footage, added animated typography and dynamic transitions, and synchronized visual elements with the music.",
  author: "EZS",
  role: "Video Editor"
},



  ],

  /* ---------- AUDIO EDITING ------------------------------------------- */
  tracks: [
  {
    title: "Sample Polanya",
    type: "Musical Composition",
    src: "assets/audio/sample-polanya.mp3",
    duration: "0:43",
    concept: "An energetic musical composition with a fast tempo of approximately 180 BPM. The track combines rhythmic sound elements and dynamic audio patterns. It creates an atmosphere of movement, activity and energy.",
    tools: "Audio Editing Software — Equalization, Compression, Volume Adjustment and Mixing.",
    work: "Created a dynamic musical composition with a fast and rhythmic sound. The main focus was on the rhythmic structure, sound balance and combination of individual musical elements. Adjusted volume levels, processed the audio and mixed the different elements to achieve a consistent and harmonious sound."
  },



  {
    title: "Detroit",
    type: "Электронная музыка",
    src: "assets/audio/detroit.mp3",
    duration: "0:48",
    concept: "Энергичная электронная композиция с быстрым темпом около 149 BPM. Трек сочетает в себе выразительный ритм, глубокие басы и динамичное звучание. Музыка создаёт атмосферу энергии, движения и интенсивности.",
    tools: "Программа для обработки аудио — эквализация, компрессия, регулировка громкости и сведение.",
    work: "Создана энергичная электронная композиция с быстрым и ритмичным звучанием. Основное внимание уделялось басовым элементам, ритмической структуре и балансу звука. Выполнена настройка громкости отдельных элементов, обработка аудио и сведение для достижения насыщенного и гармоничного звучания."
  },

    

  {
    title: "Urban Pulse",
    type: "Musical Composition",
    src: "assets/audio/sample-191.mp3",
    duration: "0:40",
    concept: "An energetic musical composition with a fast rhythmic pattern. The track combines repetitive musical elements and dynamic sounds, creating an atmosphere of movement, energy and intensity. Its rhythm gives the composition a lively and expressive character.",
    tools: "Audio Editing Software — Equalization, Compression, Volume Adjustment and Mixing.",
    work: "Created a dynamic musical composition with a strong rhythmic foundation. Focused on arranging repetitive sound elements, balancing different audio layers and maintaining a consistent rhythm. Adjusted volume levels and worked on the overall sound balance to achieve a clear and harmonious composition."
  },

{
title: "Rhythm in Motion",
type: "Musical Composition",
src: "assets/audio/audio-187bpm.mp3",
duration: "0:30",
concept: "An energetic musical composition with a fast tempo of approximately 187 BPM. The track combines rhythmic patterns and dynamic sound elements, creating an atmosphere of movement, excitement and intensity. Its fast rhythm gives the composition a lively and expressive character.",
tools: "Audio Editing Software — Equalization, Compression, Volume Adjustment and Mixing.",
work: "Created a dynamic musical composition with a fast rhythmic structure. Focused on combining different sound elements, maintaining a consistent rhythm and balancing the overall sound. Adjusted volume levels and processed the audio to achieve a clear, balanced and harmonious composition."
},

    

  ],

  /* ---------- 3D GRAPHICS --------------------------------------------- */
  /* file — путь к .glb / .gltf. Если файла нет, viewer показывает демо-фигуру (fallback),
     чтобы интерфейс работал уже сейчас. fallback: torusknot | icosahedron | sphere | box */
  models: [
{
  title: "Fountain",
  tag: "Environment",
  obj: "assets/models/fountain.obj",
  mtl: "assets/models/fountain.mtl",
  cover: "assets/images/fountain-cover.png",
  fallback: "icosahedron",
  hue: 200,
  concept: "A decorative multi-tier stone fountain designed in a low-poly style, featuring a circular stepped base, a water-filled basin, and a central ornamental structure with cascading tiers.",
  tools: "Maya: polygon modelling, mesh editing, material assignment. Exported as OBJ + MTL.",
  materials: "Two main materials: dark blue-grey water and warm beige stone.",
  work: "Modelled a multi-level circular foundation, a large fountain basin, and a central decorative column with several tiered elements. Added geometric stone details, assigned materials, and exported the finished model in OBJ format with an MTL file.",
  author: "EZS",
  role: "Modelling"
},


{
  title: "Tree no leaf",
  tag: "Environment",
  obj: "assets/models/treenoleaf.obj",
  mtl: "assets/models/treenoleaf.mtl",
  fallback: "icosahedron",
  hue: 200,
  cover: "assets/images/treenoleaf-cover.png",
  concept: "A stylized leafless tree with a tall, slightly curved trunk and several asymmetrical branches. The model represents a bare tree in a low-poly style, suitable for natural and outdoor environments.",
  tools: "Maya: polygon modelling, mesh editing, materials. Exported as OBJ + MTL.",
  materials: "Single dark black-brown material with a slightly glossy surface, giving the tree a bare and minimalist appearance.",
  work: "Modelled a tapered tree trunk with multiple branching limbs of different lengths and angles. Created smooth transitions between the trunk and branches, refined the overall silhouette, assigned a dark material, and exported the finished model in OBJ format with an MTL file.",
  author: "EZS",
  role: "Modelling"
},


{
  title: "Sweatshirt",
  tag: "Fashion & Clothing",
  obj: "assets/models/shirt.obj",
  mtl: "assets/models/shirt.mtl",
  cover: "assets/images/shirt-cover.jpg",
  fallback: "icosahedron",
  hue: 195,
  concept: "A 3D model of a long-sleeved sweatshirt with a simple, casual design. The garment features a rounded neckline, a relaxed body shape, and extended sleeves with finished cuffs and hem.",
  tools: "Autodesk Maya: polygon modelling, mesh editing, surface refinement, material creation, and OBJ/MTL export.",
  materials: "Soft light blue fabric material with a smooth surface and subtle shading, creating a clean textile appearance.",
  work: "Created a 3D sweatshirt model in Maya, shaped the main body, added long sleeves, refined the neckline, cuffs, and bottom hem. Applied a light blue material and exported the finished model in OBJ format with an MTL file.",
  author: "EZS",
  role: "3D Modelling"
},

{
  title: "Pants",
  tag: "Fashion & Clothing",
  obj: "assets/models/pants.obj",
  mtl: "assets/models/pants.mtl",
  cover: "assets/images/pants-cover.jpg",
  fallback: "icosahedron",
  hue: 220,
  concept: "A 3D model of loose-fitting trousers with a simple, modern design. The garment features two long, wide legs, a defined waistband, and subtle pocket details, creating a casual clothing style.",
  tools: "Autodesk Maya: polygon modelling, mesh editing, surface refinement, material creation, and OBJ/MTL export.",
  materials: "Dark black fabric material with a smooth, slightly glossy surface, giving the trousers a clean and minimal appearance.",
  work: "Created a 3D trousers model in Maya, shaped the waistband and two separate pant legs, added pocket and belt details, refined the overall garment structure, applied a dark fabric material, and exported the finished model in OBJ format with an MTL file.",
  author: "EZS",
  role: "3D Modelling"
},

{
  title: "Donut",
  tag: "Food & Objects",
  obj: "assets/models/donut.obj",
  mtl: "assets/models/donut.mtl",
  cover: "assets/images/donut-cover.jpg",
  fallback: "icosahedron",
  hue: 350,
  concept: "A stylized 3D model of a glazed donut with a classic ring shape, smooth pink icing, and colorful decorative sprinkles. The model features a playful and vibrant appearance, inspired by a sweet dessert.",
  tools: "Autodesk Maya: polygon modelling, mesh editing, material creation, decorative details, and OBJ/MTL export.",
  materials: "Golden-brown dough base, bright pink strawberry-style icing, and colorful sprinkles in blue, purple, and yellow.",
  work: "Created a 3D donut model in Maya, shaped the ring structure with a central hole, added a layer of pink icing, and decorated the surface with colorful sprinkles. Applied separate materials to the dough, icing, and decorations, then exported the finished model in OBJ format with an MTL file.",
  author: "EZS",
  role: "3D Modelling"
},

{
  title: "Snowman with ground",
  tag: "3D Modeling",
  obj: "assets/models/snowman with ground.obj",
  mtl: "assets/models/snowman with ground.mtl",
  cover: "assets/images/snowmanwithgr.png",
  fallback: "icosahedron",
  hue: 210,
  concept: "A stylized 3D snowman model featuring a classic winter design with a black top hat, red scarf, carrot nose, coal facial features, and wooden stick arms.",
  tools: "Autodesk Maya: polygon modeling, primitive modeling, material creation, lighting, and OBJ/MTL export.",
  materials: "Smooth white snow surface, matte black hat and coal details, red fabric scarf, orange carrot nose, and dark brown wooden branches.",
  work: "Created a stylized 3D snowman using basic geometric shapes and polygon modeling techniques. Combined three spherical snow sections with custom accessories, including a top hat, scarf, carrot nose, coal eyes and buttons, and branch arms. Applied individual materials and lighting to emphasize the model's shapes and winter character. Exported the final model in OBJ format.",
  author: "EZS",
  role: "3D Artist"
},

{
  title: "Hoodie",
  tag: "Fashion & Clothing",
  obj: "assets/models/zipHoodie.obj",
  mtl: "assets/models/zipHoodie.mtl",
  fallback: "icosahedron",
  hue: 40,
  cover: "assets/images/hoodie-cover.png",
  concept: "A stylized 3D model of a zip-up hoodie featuring a front zipper, long sleeves, a hood, and decorative wing-shaped elements on the back. The design combines casual clothing with a fantasy-inspired aesthetic.",
  tools: "Autodesk Maya: polygon modelling, mesh editing, surface refinement, material creation, and OBJ/MTL export.",
  materials: "Warm golden-yellow fabric material with dark grey zipper details, creating a soft and slightly glossy appearance.",
  work: "Created a 3D zip-up hoodie model in Maya, shaped the main body and long sleeves, modelled the hood and front zipper, and added decorative wing-shaped elements on the back. Refined the garment details, assigned materials, and exported the finished model in OBJ format with an MTL file.",
  author: "EZS",
  role: "3D Modelling"
},

{
  title: "Statue",
  tag: "Art & Sculptures",
  obj: "assets/models/CHARACTER OBJECT.obj",
  mtl: "assets/models/CHARACTER OBJECT.mtl",
  cover: "assets/images/person-cover.png",
  fallback: "icosahedron",
  hue: 35,
  concept: "A realistic 3D representation of a statue, focusing on its sculptural form, proportions, surface details, and artistic features.",
  tools: "Autodesk Maya: polygon modelling, sculpting, material creation, texturing, and OBJ/MTL export.",
  materials: "Solid stone or bronze material with realistic surface texture and detailed sculptural features.",
  work: "Created a 3D statue model in Maya, shaped the main sculptural form, refined its details, applied realistic materials, and exported the model in OBJ format.",
  author: "EZS",
  role: "3D Modelling"
},



{
  title: "Snowman",
  tag: "3D Modeling",
  obj: "assets/models/snowman.obj",
  mtl: "assets/models/snowman.mtl",
  cover: "assets/images/snowman-cover.png",
  fallback: "icosahedron",
  hue: 210,
  concept: "A stylized 3D snowman model featuring a classic winter design with a black top hat, red scarf, carrot nose, coal facial features, and wooden stick arms.",
  tools: "Autodesk Maya: polygon modeling, primitive modeling, material creation, lighting, and OBJ/MTL export.",
  materials: "Smooth white snow surface, matte black hat and coal details, red fabric scarf, orange carrot nose, and dark brown wooden branches.",
  work: "Created a stylized 3D snowman using basic geometric shapes and polygon modeling techniques. Combined three spherical snow sections with custom accessories, including a top hat, scarf, carrot nose, coal eyes and buttons, and branch arms. Applied individual materials and lighting to emphasize the model's shapes and winter character. Exported the final model in OBJ format.",
  author: "EZS",
  role: "3D Artist"
},

// {
//   title: "Person",
//   tag: "Food & Objects",
//   obj: "assets/models/treee.obj",
//   mtl: "assets/models/treee.mtl",
//   cover: "assets/images/",
//   fallback: "icosahedron",
//   hue: 35,
//   concept: "A realistic 3D representation of a donut, focusing on its shape, texture, and decorative details.",
//   tools: "Autodesk Maya: polygon modelling, material creation, texturing, and OBJ/MTL export.",
//   materials: "Soft golden-brown dough with a smooth glazed icing material.",
//   work: "Created a 3D donut model in Maya, shaped the dough, added icing details, applied materials, and exported the model in OBJ format.",
//   author: "EZS",
//   role: "3D Modelling"
// },

{
  title: "Bench",
  tag: "Environment",
  obj: "assets/models/benchsite.obj",
  mtl: "assets/models/benchsite.mtl",
  fallback: "icosahedron",
  hue: 30,
  cover: "assets/images/bench-cover.png",
  concept: "A stylized 3D model of a classic outdoor park bench featuring a wooden seat, a slatted backrest, and a decorative metal frame. The design is suitable for parks, gardens, and public outdoor environments.",
  tools: "Autodesk Maya: polygon modelling, mesh editing, material creation, and OBJ/MTL export.",
  materials: "Two main materials: dark brown wood for the seat and backrest, and dark grey metal for the supporting frame and fasteners.",
  work: "Modelled the bench structure in Maya, created individual wooden slats for the seat and backrest, and designed curved metal legs and supporting elements. Added small fastening details, assigned materials to the wooden and metal parts, and exported the finished model in OBJ format with an MTL file.",
  author: "EZS",
  role: "3D Modelling"
}
  ]
};
