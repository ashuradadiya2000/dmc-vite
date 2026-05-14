const importAll = (r) => {
  let images = {};
  r.keys().forEach((item, index) => {
    const key = item.replace('./', '').replace(/\.\w+$/, '');
    images[key] = r(item);
  });
  return images;
};

// Import all images from the directory
const images = importAll(require.context('../../assets/images/icons', false, /\.(png|jpe?g|svg)$/));

export const serpIconList = {
  review: images['review'],
  map_ranking: images['local_pack'],
  sitelinks: images['sitelinks'],
  video: images['video'],
  people_also_ask: images['people_also_ask'],
  image: images['image'],
  top_ad: images['top_ads'],
  bottom_ad: images['bottom_ads'],
  shoping_result: images['shopping_results'],
  hotel_pack: images['hotel_pack'],
  jobs: images['jobs'],
  reciepes: images['recipes'],
  faq: images['faq'],
  top_stories: images['top_stories'],
  sponsored_ad: images['sponsored_ad'],
};