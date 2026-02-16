"use client"

import { getDealProducts } from '@/constants'
import CountdownTimer from './countdown-timer'
import HorizontalScrollbar from './Horizontal-scrollbar'
import ProductCard from './product-card'

const DealSection = () => {

    const deals = getDealProducts();

  return (
    <div className='w-full py-10 bg-white shadow-lg px-4 md:px-6 lg:px-8'>
        <div className='flex items-center justify-between'>
            <h2 className='text-lg font-bold text-foreground'>
                Deal of the day
            </h2>
            <div className='flex items-center gap-x-2 text-xs'>
                Ends in <CountdownTimer hours={8} />
            </div>
        </div>
        <HorizontalScrollbar>
            {
                deals.map((product, index) => (
                    <div key={index} className='min-w-45 max-w-50 shrink-0'>
                        <ProductCard product={product} />
                    </div>
                ))
            }
        </HorizontalScrollbar>


    </div>
  )
}

export default DealSection