
import React, { useState } from "react";
import "./News.scss";
import abouttitle from "../../assets/abouttitle.jpg";
import { FaSearch } from "react-icons/fa";
const News = () => {
    const [search, setSearch] = useState("");

    // Replace this with your actual news API data
    const news = [];

    return (
        <>
            <div className="news-parent parent">
                <div className="title-banner">
                    <img src={abouttitle} alt="News" />
                    <div className="title-overlay"></div>
                    <h1>News</h1>
                </div>

                <div className="news-cont cont">
                    {news.length === 0 ? (
                        <div className="news-not-found">

                            <form
                                className="news-search"
                                onSubmit={(e) => e.preventDefault()}
                            >
                                <input
                                    type="text"
                                    placeholder="Search..."
                                    value={search}
                                    onChange={(e) =>
                                        setSearch(e.target.value)
                                    }
                                />

                                <button type="submit" aria-label="Search">
                                    <FaSearch size={18} />
                                </button>
                            </form>

                            <p>
                                It seems we can't find what you're
                                looking for.
                            </p>

                        </div>
                    ) : (
                        <div className="news-list">
                            {/* Render your news items here */}
                        </div>
                    )}
                </div>
            </div>
        </>
    );
};

export default News;
