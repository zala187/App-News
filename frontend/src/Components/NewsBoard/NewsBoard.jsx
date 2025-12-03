import React, { useEffect, useState } from "react";
import NewsItem from "../NewsItem/NewsItem";

const NewsBoard = ({ category }) => {
  const [articles, setArticles] = useState([]);

  // GSAP Animation - Runs when articles change
 
  // Fetch News From Backend
  useEffect(() => {
    const url = `http://localhost:5000/news?category=${category}&pageSize=12`;

    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        setArticles(data.articles || []);
  console.log(data);

      })
      .catch((error) => console.error("Error fetching news:", error));
      
  }, [category]);

  return (
    <div className="mt-35 px-10">
      
      {/* Page Heading */}
      <h2 className="news-heading flex justify-center gap-2 text-2xl font-thin mb-5">
        {category} <span>News</span>
      </h2>

      {/* News Grid */}
      <div className="grid sm:grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {articles
          .filter(news => news.urlToImage) 
          .map((news, index) => (
            <div key={index} className="news-item">
              <NewsItem
                title={news.title}
                description={news.description}
                src={news.urlToImage}
                url={news.url}
              />
            </div>
          ))}
      </div>

    </div>
  );
};

export default NewsBoard;