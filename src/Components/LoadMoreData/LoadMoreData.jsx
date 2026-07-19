import React, { useEffect, useState } from "react";
import "./LoadMore.css";
function LoadMoreData() {
  const [loding, setLoading] = useState(false);
  const [products, setProducts] = useState([]);
  const [count, setCount] = useState(0);
  const [disabled, setDisAbled] = useState(false);
  async function fetchData() {
    try {
      const data = await fetch(
        `https://dummyjson.com/products?limit=10&skip=${count * 10}`,
      );
      const response = await data.json();
      if (response && response.products)
        setProducts((prevProducts) => [...prevProducts, ...response.products]);
      if (products.length === 100) setDisAbled(true);
    } catch (error) {
      setLoading(false);
      console.log(error);
    }
  }

  useEffect(() => {
    fetchData();
  }, [count]);

  return (
    <div className="container">
      <div className="products-container">
        {products && products.length
          ? products.map((item) => (
              <div className="products" key={item.id}>
                <img src={item.thumbnail} alt={item.title} />
                <p>{item.title}</p>
              </div>
            ))
          : null}
      </div>
      <div className="btn">
        <button
          onClick={() => setCount((prev) => prev + 1)}
          disabled={disabled}
        >
          Load More data
        </button>
      </div>
    </div>
  );
}

export default LoadMoreData;
