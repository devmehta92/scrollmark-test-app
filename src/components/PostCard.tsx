import { type CSSProperties } from 'react';
import ExpandableText from './ExpandableText';
import type { SpotlightPost } from '../data/mockData';

type PostCardProps = {
  post: SpotlightPost;
};

const PostCard = ({ post }: PostCardProps) => {
  return (
    <article className="card post-card">
      <div className="post-card__content post-card__content--header">
        <header className="post-card__header">
          <div className="post-card__identity">
            <img
              alt={`${post.author.handle} avatar`}
              className="post-card__avatar"
              src={post.author.avatar}
            />
            <div>
              <p className="post-card__handle">@{post.author.handle}</p>
              <span className="post-card__followers">{post.author.followers}</span>
            </div>
          </div>
          <div className="post-card__actions">
            <button aria-label="Share post" type="button">
              <svg
                fill="none"
                height="22"
                viewBox="0 0 24 24"
                width="22"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M7 11.5V17a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-5.5"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.7"
                />
                <path
                  d="M12 5L16 9M12 5L8 9M12 5V14"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.7"
                />
              </svg>
            </button>
            <button aria-label="Save post" type="button">
              <svg
                fill="none"
                height="20"
                viewBox="0 0 24 24"
                width="20"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M6 3.75C4.75736 3.75 3.75 4.75736 3.75 6V22.5L12 18.75L20.25 22.5V6C20.25 4.75736 19.2426 3.75 18 3.75H6Z"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.4"
                />
              </svg>
            </button>
          </div>
        </header>
      </div>

      <div className="post-card__media">
        <img alt="Spotlight post visual" src={post.imageUrl} />
      </div>

      <div className="post-card__content post-card__content--body">
        <div className="post-card__stats">
          <div className="post-card__stats-group">
            <span className="post-card__stat">
              <span aria-hidden="true" className="post-card__stat-icon">
                <svg
                  fill="none"
                  height="16"
                  viewBox="0 0 24 24"
                  width="16"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M12 20.13L10.83 19C6 14.33 3 11.55 3 8.25C3 5.47 5.24 3.25 8 3.25C9.53 3.25 11 4.03 12 5.25C13 4.03 14.47 3.25 16 3.25C18.76 3.25 21 5.47 21 8.25C21 11.55 18 14.33 13.17 19L12 20.13Z"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.6"
                  />
                </svg>
              </span>
              <span className="post-card__stat-value">{post.stats.likes}</span>
            </span>
            <span className="post-card__stat">
              <span aria-hidden="true" className="post-card__stat-icon">
                <svg
                  fill="none"
                  height="16"
                  viewBox="0 0 24 24"
                  width="16"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M12 4.75H6.5C5.30653 4.75 4.25 5.53153 4.25 6.5V14.75C4.25 15.7185 5.30653 16.5 6.5 16.5H9.25V20.25L12.75 16.5H17.5C18.6935 16.5 19.75 15.7185 19.75 14.75V11.5"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.6"
                  />
                  <path
                    d="M17.5 3.5C16.8107 3.5 16.25 4.06066 16.25 4.75C16.25 5.43934 16.8107 6 17.5 6C18.1893 6 18.75 5.43934 18.75 4.75C18.75 4.06066 18.1893 3.5 17.5 3.5Z"
                    fill="currentColor"
                  />
                  <path
                    d="M21 9.5C21 10.8807 19.8807 12 18.5 12C17.1193 12 16 10.8807 16 9.5C16 8.11929 17.1193 7 18.5 7C19.8807 7 21 8.11929 21 9.5Z"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.6"
                  />
                </svg>
              </span>
              <span className="post-card__stat-value">{post.stats.comments}</span>
            </span>
          </div>
          <span className="post-card__growth">
            <span aria-hidden="true" className="post-card__growth-icon">
              <svg
                fill="none"
                height="16"
                viewBox="0 0 24 24"
                width="16"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M3.75 15.75L8.75 10.75L12.75 14.75L19.25 8.25"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.8"
                />
                <path
                  d="M20.25 11.25V7.75H16.75"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.8"
                />
              </svg>
            </span>
            <span className="post-card__growth-value">
              {post.stats.growth.replace('+', '')}
            </span>
          </span>
        </div>

        <ExpandableText clampLines={2} text={post.summary} />

        <div className="post-card__timestamp">{post.timestamp}</div>

        <div className="post-card__tags">
          {post.tags.map((tag) => (
            <span
              className="accent-chip"
              key={tag.id}
              style={{ ['--chip-color' as string]: tag.color } as CSSProperties}
            >
              {tag.label}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
};

export default PostCard;
