import HighlightsCarousel from './HighlightsCarousel';
import PostCard from './PostCard';
import ProfileCard from './ProfileCard';
import { featuredProfile, spotlightPost } from '../data/mockData';

const DashboardShell = () => (
  <main className="dashboard">
    <section className="dashboard__section" aria-label="Spotlight post">
      <PostCard post={spotlightPost} />
    </section>

    <section className="dashboard__section" aria-label="Featured creator profile">
      <ProfileCard profile={featuredProfile} />
    </section>
  </main>
);

export default DashboardShell;
