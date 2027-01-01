import React, { useEffect, useState } from "react";
import axios from "axios";
import OwlCarousel from "react-owl-carousel";
import { Link } from "react-router-dom";
import Skeleton from "../UI/Skeleton";


const carouselOptions = {
  className: "owl-theme",
  items: 4,
  slideBy: 1,
  loop: true,
  nav: true,
  navText: ["‹", "›"],
  dots: false,
  smartSpeed: 500,
  margin: 24,
  responsive: {
    0: { items: 1 },
    576: { items: 2 },
    768: { items: 4 },
  },
};

const HotCollections = () => {
  const [collections, setCollections] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    const fetchCollections = async () => {
      try {
        const response = await axios.get(
          "https://us-central1-nft-cloud-functions.cloudfunctions.net/hotCollections"
        );

        if (!Array.isArray(response.data)) {
          throw new Error("The hot collections API returned an unexpected response.");
        }

        if (isMounted) {
          setCollections(response.data);
        }
      } catch (requestError) {
        if (isMounted) {
          setError(
            requestError instanceof Error
              ? requestError.message
              : "Failed to load hot collections."
          );
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    fetchCollections();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <section id="section-collections" className="no-bottom">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="text-center">
              <h2>Hot Collections</h2>
              <div className="small-border bg-color-2"></div>
            </div>
          </div>
          {isLoading && (
            <div
              className="col-lg-12"
              role="status"
              aria-live="polite"
              aria-label="Loading hot collections"
            >
              <div className="row" aria-hidden="true">
                {Array.from({ length: 4 }, (_, index) => (
                  <div className="col-12 col-sm-6 col-md-3" key={index}>
                    <div className="nft_coll">
                      <div className="nft_wrap">
                        <Skeleton
                          width="100%"
                          height="200px"
                          borderRadius="10px 10px 0 0"
                        />
                      </div>
                      <div className="nft_coll_pp">
                        <Skeleton
                          width="60px"
                          height="60px"
                          borderRadius="50%"
                        />
                      </div>
                      <div className="nft_coll_info">
                        <Skeleton
                          width="65%"
                          height="20px"
                          borderRadius="4px"
                        />
                        <div>
                          <Skeleton
                            width="40%"
                            height="16px"
                            borderRadius="4px"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
          {error && (
            <p className="col-lg-12" role="alert">
              Unable to load hot collections: {error}
            </p>
          )}
          {collections.length > 0 && (
            <div className="col-lg-12">
              <OwlCarousel {...carouselOptions}>
                {collections.map((collection) => (
                  <div className="item" key={collection.id}>
                    <div className="nft_coll">
                      <div className="nft_wrap">
                        <Link to="/item-details">
                          <img
                            src={collection.nftImage}
                            className="lazy img-fluid"
                            alt={collection.title}
                          />
                        </Link>
                      </div>
                      <div className="nft_coll_pp">
                        <Link to="/author">
                          <img
                            className="lazy pp-coll"
                            src={collection.authorImage}
                            alt={`${collection.title} creator`}
                          />
                        </Link>
                        <i className="fa fa-check"></i>
                      </div>
                      <div className="nft_coll_info">
                        <Link to="/explore">
                          <h4>{collection.title}</h4>
                        </Link>
                        <span>ERC-{collection.code}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </OwlCarousel>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default HotCollections;