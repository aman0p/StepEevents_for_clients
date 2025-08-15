'use client'
import { motion, useInView } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import SingleCreativeMind from './SingleCreativeMind'
import Slider from 'react-infinite-logo-slider'

function CreativeMind() {
  const ref = useRef(null)
  const inView = useInView(ref)
  const [creativeMindList, setcreativeMindList] = useState<any>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch('/api/page-data')
        if (!res.ok) throw new Error('Failed to fetch')

        const data = await res.json()
        setcreativeMindList(data?.creativeMindList)
      } catch (error) {
        console.error('Error fetching services:', error)
      }
    }

    fetchData()
  }, [])

  const bottomAnimation = (index: any) => ({
    initial: { y: '5%', opacity: 0 },
    animate: inView ? { y: 0, opacity: 1 } : { y: '10%', opacity: 0 },
    transition: { duration: 0.4, delay: 0.4 + index * 0.3 },
  })
  return (
    <section id='team'>
      <div ref={ref} className='2xl:py-20 py-11'>
        <div className='container'>
          <div className='flex flex-col justify-center items-center gap-10 md:gap-20'>
            <div className='max-w-32 text-center'>
              <motion.div {...bottomAnimation(-1)}>
                <h2>
                  Meet the creative minds behind{' '}
                  <span className='instrument-font italic font-normal dark:text-white/70'>
                    our success
                  </span>
                </h2>
              </motion.div>
            </div>
            <div className='w-full overflow-hidden mt-10 [mask-image:linear-gradient(to_right,transparent,black_20%,black_80%,transparent)]'>
              {creativeMindList && creativeMindList.length > 0 && (
                <Slider
                  width="300px"
                  duration={10}
                  pauseOnHover={true}
                  blurBorders={false}
                >
                  {creativeMindList?.map((item: any, index: any) => (
                    <motion.div {...bottomAnimation(index)} key={index}>
                      <SingleCreativeMind key={index} creativemind={item}/>
                    </motion.div>
                  ))}
                </Slider>
              )}
            </div>
           
           </div>
        </div>
      </div>
    </section>
  )
}

export default CreativeMind
