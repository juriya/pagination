import { useState, useEffect } from "react";
import Product from "./Product.jsx";

function App() {
  const [products, setProducts] = useState([]);
  const [currentPage, setCurrentPage] = useState(0);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const response = await fetch("https://dummyjson.com/products?limit=500");
    const data = await response.json();
    setProducts(data.products);
  };

  const PAGE_SIZE = 10;
  const totalProducts = products.length;
  const noOfPages = Math.ceil(totalProducts / PAGE_SIZE);
  const start = currentPage * PAGE_SIZE;
  const end = start + PAGE_SIZE;

  function handlePageChange(n) {
    setCurrentPage(n);
  }

  function goToPrevPage() {
    setCurrentPage((prev) => prev - 1);
  }

  function goToNextPage() {
    setCurrentPage((prev) => prev + 1);
  }

  return !products.length ? (
    <p>No Products Found</p>
  ) : (
    <>
      <div className="App">
        <h1>Pagination</h1>
        <div className="products-container">
          {products.slice(start, end).map((p) => (
            <Product key={p.id} image={p.thumbnail} title={p.title} />
          ))}
        </div>
        <div className="pagination-container">
          <button
            disabled={currentPage < 1}
            className="page-number"
            onClick={() => goToPrevPage()}
          >
            Prev
          </button>
          {[
            ...Array(noOfPages)
              .keys()
              .map((n) => (
                <button
                  className={
                    "page-number " + (n === currentPage ? "active" : "")
                  }
                  key={n}
                  onClick={() => handlePageChange(n)}
                >
                  {n}
                </button>
              )),
          ]}
          <button
            disabled={currentPage === noOfPages - 1}
            className="page-number"
            onClick={() => goToNextPage()}
          >
            Next
          </button>
        </div>
      </div>
    </>
  );
}

export default App;
