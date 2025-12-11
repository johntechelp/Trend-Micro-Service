import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, ArrowRight } from 'lucide-react';
import { MOCK_BLOG_POSTS } from '../constants';

const Blog: React.FC = () => {
  return (
    <div className="py-16 bg-white min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Troubleshooting Blog</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Tips, tricks, and guides for maintaining your digital security.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {MOCK_BLOG_POSTS.map((post) => (
            <article key={post.id} className="flex flex-col bg-white rounded-lg shadow-lg overflow-hidden border border-gray-100">
              <div className="flex-shrink-0">
                <img className="h-48 w-full object-cover" src={post.image} alt={post.title} />
              </div>
              <div className="flex-1 p-6 flex flex-col justify-between">
                <div className="flex-1">
                  <p className="text-sm font-medium text-brand-red flex items-center gap-1 mb-2">
                    <Calendar className="h-4 w-4" />
                    {post.date}
                  </p>
                  <Link to={post.slug} className="block mt-2">
                    <p className="text-xl font-semibold text-gray-900 hover:text-brand-red transition-colors">
                      {post.title}
                    </p>
                    <p className="mt-3 text-base text-gray-500">
                      {post.excerpt}
                    </p>
                  </Link>
                </div>
                <div className="mt-6 flex items-center">
                  <Link to={post.slug} className="flex items-center text-brand-red hover:text-red-700 font-medium group">
                    Read full article 
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Blog;