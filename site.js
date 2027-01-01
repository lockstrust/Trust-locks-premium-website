document.getElementById('year').textContent=new Date().getFullYear();const menu=document.querySelector('.hamb');if(menu)menu.addEventListener('click',()=>{const nav=document.getElementById('nav');nav.classList.toggle('open');menu.setAttribute('aria-expanded',nav.classList.contains('open'))});
// Illustrative testimonial copy for layout preview. Replace with verified customer feedback before public use.
const testimonials=[
 {quote:"The finish is neat and the lock operates smoothly. It gives a good, premium feel.",by:"Amit Sharma · Delhi"},
 {quote:"A useful range of hardware products, and the designs work well for contemporary homes.",by:"Rahul Agarwal · Jaipur"},
 {quote:"We appreciate the product variety and the attention given to the finishing details.",by:"Vikas Gupta · Lucknow"},
 {quote:"The mortice sets have a clean look and the quality feels consistent across the range.",by:"Sandeep Verma · Noida"},
 {quote:"The team was helpful with our product enquiry and the overall experience was straightforward.",by:"Rohit Jain · Agra"},
 {quote:"Good selection of locks and handles. The products are practical and look well-finished.",by:"Manish Kumar · Kanpur"},
 {quote:"The products have a smart appearance and offer options for different types of projects.",by:"Ankit Bansal · Ghaziabad"},
 {quote:"We like the balance of design, finish and choice available in the hardware range.",by:"Deepak Mehta · Ahmedabad"},
 {quote:"A professional approach and a good collection for customers looking for dependable hardware.",by:"Pankaj Singh · Gurugram"},
 {quote:"The range covers several everyday requirements, with a finish that looks considered.",by:"Nitin Maheshwari · Aligarh"}
];
let qi=0;
function showQuote(){
 const q=document.getElementById('quoteText');
 const by=document.getElementById('quoteBy');
 if(!q||!by)return;
 q.textContent=testimonials[qi].quote;
 by.textContent=testimonials[qi].by;
}
document.getElementById('quotePrev')?.addEventListener('click',()=>{qi=(qi+testimonials.length-1)%testimonials.length;showQuote()});
document.getElementById('quoteNext')?.addEventListener('click',()=>{qi=(qi+1)%testimonials.length;showQuote()});
showQuote();
