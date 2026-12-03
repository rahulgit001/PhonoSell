/* Reviews section behavior */
(() => {
const $ = window.Phonosell.$;
const toast = window.Phonosell.toast;
/* ---------- Local reviews and review dialog ---------- */
const reviewDialog=$('#reviewDialog');
const reviewOpen=$('#reviewOpen');
const reviewClose=$('#reviewClose');
const reviewForm=$('#reviewForm');
const reviewList=$('#reviewList');
const reviewStorageKey='phonosell-local-reviews';
const demoReviews=[
  {name:'Quote Experience',city:'Your city',rating:5,text:'Share how clear and helpful your first device quote felt.',demo:true},
  {name:'Pickup Experience',city:'Your city',rating:5,text:'Tell customers how convenient your doorstep pickup was.',demo:true},
  {name:'Device Inspection',city:'Your city',rating:5,text:'Describe how clearly the final device condition was explained.',demo:true},
  {name:'Payout Experience',city:'Your city',rating:5,text:'Share your preferred payout experience with future sellers.',demo:true},
  {name:'Support Experience',city:'Your city',rating:5,text:'Review the help and support you received during the process.',demo:true},
  {name:'Overall Experience',city:'Your city',rating:5,text:'Write a short, honest summary of selling with PhonoSell.',demo:true}
];

const getLocalReviews=()=>{
  try {
    const reviews=JSON.parse(localStorage.getItem(reviewStorageKey)||'[]');
    return Array.isArray(reviews)?reviews:[];
  } catch {
    return [];
  }
};

const renderLocalReviews=()=>{
  if(!reviewList)return;
  const submittedReviews=getLocalReviews();
  const reviews=submittedReviews.length?submittedReviews.slice(-6).reverse():demoReviews;
  if(!reviews.length){
    return;
  }

  reviewList.replaceChildren();
  reviews.forEach(review=>{
    const card=document.createElement('article');
    card.className='review-card';
    if(review.demo)card.classList.add('review-demo-card');

    const top=document.createElement('div');
    top.className='review-card-top';
    const avatar=document.createElement('span');
    avatar.className='review-avatar';
    const initials=String(review.name).split(/\s+/).map(part=>part[0]).join('').slice(0,2).toUpperCase();
    avatar.textContent=initials;
    const person=document.createElement('div');
    person.className='review-person';
    const name=document.createElement('b');
    name.textContent=review.name;
    const status=document.createElement('small');
    status.textContent=review.demo?'Demo prompt':'Local review';
    person.append(name,status);
    top.append(avatar,person);

    const stars=document.createElement('span');
    stars.className='review-card-stars';
    stars.textContent='★'.repeat(review.rating)+'☆'.repeat(5-review.rating);

    const text=document.createElement('p');
    text.textContent=review.text;
    const meta=document.createElement('small');
    meta.textContent=review.demo?review.city:'Local review';

    card.append(top,stars,text,meta);
    reviewList.append(card);
  });

  if(submittedReviews.length){
    const average=submittedReviews.reduce((sum,review)=>sum+Number(review.rating),0)/submittedReviews.length;
    $('#reviewAverage').textContent=average.toFixed(1);
    $('#reviewCount').textContent=`(${submittedReviews.length} ${submittedReviews.length===1?'review':'reviews'})`;
  }else{
    $('#reviewAverage').textContent='New';
    $('#reviewCount').textContent='(6 demo prompts)';
  }
  const prev=$('#reviewPrev');
  const next=$('#reviewNext');
  if(prev&&next){
    prev.disabled=false;
    next.disabled=false;
  }
};

const reviewPrev=$('#reviewPrev');
const reviewNext=$('#reviewNext');
if(reviewPrev&&reviewNext&&reviewList){
  let reviewTimer=null;
  const moveReviews=direction=>{
    const card=reviewList.querySelector('.review-card');
    const distance=card?(card.getBoundingClientRect().width||card.offsetWidth)+12:300;
    const atStart=reviewList.scrollLeft<=4;
    const atEnd=reviewList.scrollLeft+reviewList.clientWidth>=reviewList.scrollWidth-4;

    if(direction>0&&atEnd){
      reviewList.scrollTo({left:0,behavior:'smooth'});
    }else if(direction<0&&atStart){
      reviewList.scrollTo({left:reviewList.scrollWidth,behavior:'smooth'});
    }else{
      reviewList.scrollBy({left:distance*direction,behavior:'smooth'});
    }
  };
  const restartReviewTimer=()=>{
    clearInterval(reviewTimer);
    if(!matchMedia('(prefers-reduced-motion:reduce)').matches){
      reviewTimer=setInterval(()=>moveReviews(1),4200);
    }
  };
  reviewPrev.onclick=()=>{
    moveReviews(-1);
    restartReviewTimer();
  };
  reviewNext.onclick=()=>{
    moveReviews(1);
    restartReviewTimer();
  };
  reviewList.addEventListener('mouseenter',()=>clearInterval(reviewTimer));
  reviewList.addEventListener('mouseleave',restartReviewTimer);
  reviewList.addEventListener('focusin',()=>clearInterval(reviewTimer));
  reviewList.addEventListener('focusout',restartReviewTimer);
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden)clearInterval(reviewTimer);
    else restartReviewTimer();
  });
  restartReviewTimer();
}

if(reviewDialog&&reviewOpen&&reviewClose&&reviewForm){
  reviewOpen.onclick=()=>reviewDialog.showModal();
  reviewClose.onclick=()=>reviewDialog.close();
  reviewDialog.addEventListener('click',event=>{
    if(event.target===reviewDialog)reviewDialog.close();
  });
  reviewForm.onsubmit=event=>{
    event.preventDefault();
    const data=new FormData(reviewForm);
    const reviews=getLocalReviews();
    reviews.push({
      name:String(data.get('name')).trim(),
      city:String(data.get('city')).trim(),
      rating:Number(data.get('rating')),
      text:String(data.get('review')).trim(),
      createdAt:new Date().toISOString()
    });
    localStorage.setItem(reviewStorageKey,JSON.stringify(reviews));
    renderLocalReviews();
    reviewForm.reset();
    reviewDialog.close();
    toast('Your review has been saved locally.');
  };
  renderLocalReviews();
}
})();
