import React from "react";
import "./NewsItem.css"

const NewsItem = ({title,description,src,url}) => {
  return (

    

<div className="bg-neutral-primary-soft block max-w-lg p-6 border border-default rounded-base shadow-xs">
    <a href="#">
        <img className="rounded-base w-full h-50" src={src} alt="" />
    </a>
    <a href="#">
        <h5 className="mt-6 mb-2 text-sm font-thin tracking-tight text-heading">
           {title ? title.slice(0, 50) : "No Title"}
        </h5>
    </a>
    <p className="mb-6 text-body text-xs">
       {description ? description.slice(0, 100) + "..." : "No description available."}
    </p>
    <a href={url} className="inline-flex items-center text-body bg-neutral-secondary-medium box-border border border-default-medium hover:bg-neutral-tertiary-medium hover:text-heading focus:ring-4 focus:ring-neutral-tertiary shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none">
        Read more
    </a>
</div>

//     <div className="max-w-350 h-130 mx-auto bg-white rounded-2xl shadow-sm p-3">
//     <img
//   src={src}
//   alt="news-img"
//   className="w-full h-60 object-cover rounded"
// />


// <div className="p-2">

//      <h2 className="text-lg font-semibold mb-2">
//   {title ? title.slice(0, 50) : "No Title"}
// </h2>

//       <p className="text-gray-600 mb-4">
//         {description ? description.slice(0, 100) + "..." : "No description available."}
//       </p>

      

//     <button className="dark:bg-white rounded-lg px-4 py-2 shadow dark:text-dark"><a href={url} className="">Read More</a>
// </button>  
// </div>   
//     </div>
  );
};

export default NewsItem;