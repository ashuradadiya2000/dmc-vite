import { SliderData1, SliderData2 } from '../data';
import { isArrayValid } from '../../../helper';


const ContentSlider = () => {
  return (
    <>
      <div className='content-slider-block'>
        {isArrayValid(SliderData1)?.map((el, index) => {
          return (
            <div className="slider-item" key={index}>
              <img src={el?.icons} />
              <h6>{el?.value}</h6>
            </div>
          )
        })}
      </div>
      <div className='content-slider-block marquee-reverse'>
        {isArrayValid(SliderData2)?.map((el, index) => {
          return (
            <div className="slider-item" key={index}>
              <img src={el?.icons} />
              <h6>{el?.value}</h6>
            </div>
          )
        })}
      </div>
    </>
  )
}

export default ContentSlider