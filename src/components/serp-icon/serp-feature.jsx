import React from 'react';
import Local_pack from "../../assets/images/icons/local_pack.png";
import Review from "../../assets/images/icons/review.png";
import Sitelinks from "../../assets/images/icons/sitelinks.png";
import Video from "../../assets/images/icons/video.png";
import People_also_ask from "../../assets/images/icons/people_also_ask.png";
import Image from "../../assets/images/icons/image.png";
import Top_ads from "../../assets/images/icons/top_ads.png";
import Bottom_ads from "../../assets/images/icons/bottom_ads.png";
import Shopping_results from "../../assets/images/icons/shopping_results.png";
import Hotel_pack from "../../assets/images/icons/hotel_pack.png";
import Jobs from "../../assets/images/icons/jobs.png";
import Recipes from "../../assets/images/icons/recipes.png";
import Faq from "../../assets/images/icons/faq.png";
import Top_stories from "../../assets/images/icons/top_stories.png";
import Sponsored_ad from "../../assets/images/icons/sponsored_ad.png";
import SerpIcons from '.';

const SerpFeature = ({ item, id }) => {
   const map_ranking = item?.item?.find((item) => item?.map_ranking == 1);
   const review = item?.item?.find((item) => item?.review == 1);
   const sitelinks = item?.item?.find((item) => item?.sitelinks == 1);
   const video = item?.item?.find((item) => item?.video == 1);
   const people_also_ask = item?.item?.find((item) => item?.people_also_ask == 1);
   const image = item?.item?.find((item) => item?.image == 1);
   const top_ad = item?.item?.find((item) => item?.top_ad == 1);
   const bottom_ad = item?.item?.find((item) => item?.bottom_ad == 1);
   const shoping_result = item?.item?.find((item) => item?.shoping_result == 1);
   const hotel_pack = item?.item?.find((item) => item?.hotel_pack == 1);
   const jobs = item?.item?.find((item) => item?.jobs == 1);
   const reciepes = item?.item?.find((item) => item?.reciepes == 1);
   const faq = item?.item?.find((item) => item?.faq == 1);
   const top_stories = item?.item?.find((item) => item?.top_stories == 1);
   const sponsored_ad = item?.item?.find((item) => item?.sponsored_ad == 1);

   const tempObj = [
      { label: map_ranking ? 1 : 0, img: Local_pack, name: 'Local Lack' },
      { label: review ? 1 : 0, img: Review, name: 'Review' },
      { label: sitelinks ? 1 : 0, img: Sitelinks, name: 'Sitelink' },
      { label: video ? 1 : 0, img: Video, name: 'Video' },
      { label: people_also_ask ? 1 : 0, img: People_also_ask, name: 'People Also Ask' },
      { label: image ? 1 : 0, img: Image, name: 'Image' },
      { label: top_ad ? 1 : 0, img: Top_ads, name: 'Top Ads' },
      { label: bottom_ad ? 1 : 0, img: Bottom_ads, name: 'Bottom Ads' },
      { label: shoping_result ? 1 : 0, img: Shopping_results, name: 'Shopping' },
      { label: hotel_pack ? 1 : 0, img: Hotel_pack, name: 'Hotel Pack' },
      { label: jobs ? 1 : 0, img: Jobs, name: 'Jobs' },
      { label: reciepes ? 1 : 0, img: Recipes, name: 'Recipes' },
      { label: faq ? 1 : 0, img: Faq, name: 'Faq' },
      { label: top_stories ? 1 : 0, img: Top_stories, name: 'Top Stories' },
      { label: sponsored_ad ? 1 : 0, img: Sponsored_ad, name: 'Sponsored Ad' }
   ]
   const showSerphandle = (e) => {
      if (e.currentTarget.parentNode.getAttribute('show') == 'true') {
         e.currentTarget.parentNode.setAttribute('show', false);
      } else {
         const classes = document.querySelectorAll('.serp-icon');
         classes.forEach((element) => {
            element.removeAttribute('show')
         })
         e.stopPropagation();
         e.currentTarget.parentNode.setAttribute('show', true);
      }
   }
   return (
      <div className="serp-icon">
         {
            tempObj.sort((a, b) => b.label - a.label).map((el, i) => {
               return <SerpIcons name={el?.name} image={el?.img} enable={el?.label} />
            })
         }
         <button
            onClick={showSerphandle}
            className="more-btn">
            <i className="ri-more-line"></i>
         </button>
      </div>
   )
}

export default SerpFeature