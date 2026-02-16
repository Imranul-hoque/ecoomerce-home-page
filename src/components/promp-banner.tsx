import Image from 'next/image'


type Props = {
    image : string
}

const PromoBanner = ({ image } : Props) => {
  return (
   <div className='w-full px-4 py-10 md:px-6 lg:px-8'>
    <Image 
      src={image}
      alt='Promo'
      width={1300}
      height={700}
      className='object-cover bg-cover bg-center h-auto w-full'
    /> 
   </div>
  )
}

export default PromoBanner