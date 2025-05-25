import img1 from '../../../assets/images/card1.png';
import img2 from '../../../assets/images/card2.png';
import img3 from '../../../assets/images/card3.png';
import Card from './Card';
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
const CardGrid = () => {
  return (
      <div className="grid 1400:grid-cols-4 desktop:grid-cols-3 tablet:grid-cols-2 500:grid-cols-2 mobile-grid-cols-1 gap-6">
      {cardData?.map((card, index) => (
        <Card key={index}
          image={card.image}
          title={card.title}
          subtitle={card.subtitle} />
      ))}
    </div>
  )
}

export default CardGrid

