import MainLayout from '../layouts/MainLayout';
import FeatureList from '../components/FeatureList';
import CourseList from '../components/CourseList';

function HomePage() {
  return (
    <div>
      <MainLayout />
      <FeatureList />
      <CourseList />
    </div>
  );
}

export default HomePage;
