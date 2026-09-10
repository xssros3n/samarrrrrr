import React from 'react'

const SERVICES = [
  {
    title: 'Reels & Short-Form Editing',
    body:
      'Eye-catching Instagram Reels, YouTube Shorts, and scroll-stopping short-form content that drives engagement and grows your audience.',
  },
  {
    title: 'YouTube Video Editing',
    body:
      'Full-length YouTube videos, vlogs, podcasts, and tutorials with professional polish, seamless pacing, and viewer retention techniques.',
  },
  {
    title: 'Cinematic Editing & Color Grading',
    body:
      'Film-grade color correction, cinematic transitions, and visual storytelling that elevates raw footage into art.',
  },
  {
    title: 'Motion Graphics & Promotional Videos',
    body:
      'Dynamic animated intros, brand promos, lower thirds, and visual effects that make your content stand out.',
  },
]

const SubHeader = () => {
  return (
    <div className='relative md:absolute md:top-1/5 md:right-0 md:left-auto w-full md:mt-40 z-10 flex flex-col items-center md:items-end px-5 md:pr-10'>
      <div className='w-full md:w-[45vw] text-sm sm:text-base md:text-2xl flex flex-col gap-2 md:gap-4 leading-relaxed md:leading-snug text-center md:text-left'>
        <p>
          Samar Rathore is a professional video editor from Jaipur, Rajasthan, crafting scroll-stopping reels, cinematic edits, and high-impact content for creators and brands across India.
        </p>
        <p>
          Recognized among the Top 50 Video Editors in Rajasthan, he transforms raw footage into compelling visual stories that captivate audiences and drive real results.
        </p>
      </div>

      <div className='about-inline-services w-full md:w-[45vw] mt-6 md:mt-12 h-auto md:h-[36vh]'>
        <div className='about-inline-services__head'>
          <span className='about-inline-services__label'>SERVICES</span>
        </div>
        <div className='about-inline-services__grid'>
          {SERVICES.map((service) => (
            <article key={service.title} className='about-inline-services__item'>
              <h4>{service.title}</h4>
              <p>{service.body}</p>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}

export default SubHeader
