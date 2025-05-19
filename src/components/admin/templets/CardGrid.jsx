import React from 'react'
import Card from './Card';
import img1 from '../../../assets/images/card1.png'
import img2 from '../../../assets/images/card2.png'
import img3 from '../../../assets/images/card3.png'
const cardData = [
  // -----------------------------------------------Card Data------------------------------------------------ 
  {
    image: img1,
    title: "Param Wellness Offer",
    subtitle: "Marketing Template"
  },
  {
    image: img2,
    title: "Param Wellness Services",
    subtitle: "Wellness Template"
  },
  {
    image: img3,
    title: "Param Wellness Services",
    subtitle: "Wellness Template"
  },
   {
    image: img2,
    title: "Param Wellness Services",
    subtitle: "Wellness Template"
  }, {
    image: img1,
    title: "Param Wellness Services",
    subtitle: "Wellness Template"
  },
   {
    image: img2,
    title: "Param Wellness Services",
    subtitle: "Wellness Template"
  },
   {
    image: img3,
    title: "Param Wellness Services",
    subtitle: "Wellness Template"
  },
   {
    image: img2,
    title: "Param Wellness Services",
    subtitle: "Wellness Template"
  },
   {
    image: img1,
    title: "Param Wellness Services",
    subtitle: "Wellness Template"
  },
   {
    image: img2,
    title: "Param Wellness Services",
    subtitle: "Wellness Template"
  },
   {
    image: img3,
    title: "Param Wellness Services",
    subtitle: "Wellness Template"
  },
   {
    image: img2,
    title: "Param Wellness Services",
    subtitle: "Wellness Template"
  },
];
function CardGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 p-6">
      {cardData.map((card, index) => (
        <Card key={index}
          image={card.image}
          title={card.title}
          subtitle={card.subtitle}/>
      ))}
    </div>
  )
}

export default CardGrid
