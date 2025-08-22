import React from 'react';
import './Blog.css';
import blog_1 from '../../assets/events-1.jpg';
import blog_2 from '../../assets/events-2.jpg';
import blog_3 from '../../assets/events-3.jpg';
import { AiOutlineLike } from "react-icons/ai";
import { FaRegComment } from "react-icons/fa6";
import { RiShareForwardLine } from "react-icons/ri";
import { IoMdTime } from "react-icons/io";

const Blog=()=> {
  return (
    <div>
        <section className='Blog'>
            <div className="container">
                <div className="blog-section">
                    <div className="blog-header">
                        <div className="blog-header-cls">
                            <h1>Our Leasted Blog</h1>
                            <hr />
                        </div>
                    </div>


                    <div className="row">
                        <div className="col-lg-4 col-sm-6 col-md-6 col-12">
                            <div className="blog-box">
                                <div className="blog-img">
                                    <img src={blog_1} alt="" />

                                </div>
                                <div className="blog-text">
                                    <div className="blog-head">
                                        <h1>Create a most buitiful website</h1>
                                    </div>
                                    <div className="blog-pera">
                                        <p>consequuntur nemo dicta quasi, magnam quis cumque magni a quaerat commodi eaque? At et laborum necessitatibus, aliquid consequuntur incidunt eius voluptatibus fuga architecto vel facere accusantium error repudiandae?</p>
                                    </div>
                                    <div className="blog-icons">
                                        <i className='time'><IoMdTime /> 1h</i>
                                        <i className='like'><AiOutlineLike /></i>
                                        <i className='comment'><FaRegComment /></i>
                                        <i className='forward'><RiShareForwardLine /></i>

                                    </div>
                                </div>
                            </div>

                        </div>

                         <div className="col-lg-4 col-sm-6 col-md-6 col-12">
                            <div className="blog-box">
                                <div className="blog-img">
                                    <img src={blog_2} alt="" />

                                </div>
                                <div className="blog-text">
                                    <div className="blog-head">
                                        <h1>Create a most buitiful website</h1>
                                    </div>
                                    <div className="blog-pera">
                                        <p>consequuntur nemo dicta quasi, magnam quis cumque magni a quaerat commodi eaque? At et laborum necessitatibus, aliquid consequuntur incidunt eius voluptatibus fuga architecto vel facere accusantium error repudiandae?</p>
                                    </div>
                                    <div className="blog-icons">
                                        <i className='time'><IoMdTime /> 1h</i>
                                        <i className='like'><AiOutlineLike /></i>
                                        <i className='comment'><FaRegComment /></i>
                                        <i className='forward'><RiShareForwardLine /></i>

                                    </div>
                                </div>
                            </div>

                        </div>

                         <div className="col-lg-4 col-sm-6 col-md-6 col-12">
                            <div className="blog-box">
                                <div className="blog-img">
                                    <img src={blog_3} alt="" />

                                </div>
                                <div className="blog-text">
                                    <div className="blog-head">
                                        <h1>Create a most buitiful website</h1>
                                    </div>
                                    <div className="blog-pera">
                                        <p>consequuntur nemo dicta quasi, magnam quis cumque magni a quaerat commodi eaque? At et laborum necessitatibus, aliquid consequuntur incidunt eius voluptatibus fuga architecto vel facere accusantium error repudiandae?</p>
                                    </div>
                                    <div className="blog-icons">
                                        <i className='time'><IoMdTime /> 1h</i>
                                        <i className='like'><AiOutlineLike /></i>
                                        <i className='comment'><FaRegComment /></i>
                                        <i className='forward'><RiShareForwardLine /></i>

                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>

                </div>
            </div>
        </section>

    </div>
  )
}

export default Blog;